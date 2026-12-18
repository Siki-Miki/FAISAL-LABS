import path from "path"
import { createHash } from "node:crypto"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

const INLINE_SCRIPT_PATTERN = /<script>([\s\S]*?)<\/script>/

const buildContentSecurityPolicy = (scriptHash: string) =>
  [
    "default-src 'self'",
    `script-src 'self' 'sha256-${scriptHash}'`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ")

// GitHub Pages does not support custom HTTP headers, so the production build
// injects a Content-Security-Policy meta tag with a hash for the inline theme
// bootstrap script. Dev mode is left untouched for Vite HMR.
const productionCspPlugin = () => ({
  name: "faisal-labs-csp",
  apply: "build" as const,
  transformIndexHtml: {
    order: "post" as const,
    handler(html: string) {
      const inlineScript = html.match(INLINE_SCRIPT_PATTERN)?.[1]
      if (!inlineScript) return html

      const scriptHash = createHash("sha256").update(inlineScript).digest("base64")
      const policy = buildContentSecurityPolicy(scriptHash)
      const metaTag = `<meta http-equiv="Content-Security-Policy" content="${policy}" />`

      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n  ${metaTag}`
      )
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  // يمكن تغيير الـ base عبر VITE_BASE (مثلاً عند استخدام Custom Domain اجعله '/')
  base: process.env.VITE_BASE ?? '/FAISAL-LABS/',
  plugins: [react(), productionCspPlugin()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined
          if (
            id.includes("framer-motion") ||
            id.includes("motion-dom") ||
            id.includes("motion-utils")
          ) {
            return "framer-motion"
          }
          if (id.includes("react-icons")) return "icons"
          if (id.includes("i18next")) return "i18n"
          if (
            id.includes("react-dom") ||
            id.includes("/react/") ||
            id.includes("scheduler")
          ) {
            return "react-vendor"
          }
          return undefined
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
