# FAISAL LABS

الموقع التعريفي لـ **Faisal Labs**، مبني بـ React 19 وTypeScript وVite 7 وTailwind CSS، مع دعم أربع لغات (العربية RTL، الإنجليزية، الروسية، اليابانية)، وثيم فاتح/داكن، وقسم تواصل يعمل عبر `mailto:` مع أدوات نسخ احتياطية.

## المتطلبات

- **Node.js**: `>= 20.19` (تم التطوير والتحقق على Node.js 26.13.1)
- **pnpm**: `12.30.1` (المحدد في `packageManager` داخل `package.json`)

```bash
corepack enable
pnpm install
```

> على Windows إذا كان تشغيل سكربتات PowerShell معطلاً، استخدم `pnpm.cmd` بدلاً من `pnpm`.

## التشغيل والبناء

```bash
pnpm dev          # تشغيل سيرفر التطوير على المنفذ 3000
pnpm build        # فحص TypeScript ثم بناء الإنتاج في dist/
pnpm preview      # معاينة نسخة الإنتاج محلياً
```

### الفحوصات والجودة

```bash
pnpm typecheck    # tsc -b --pretty false
pnpm lint         # eslint .
pnpm test         # تشغيل اختبارات Vitest مرة واحدة
pnpm test:watch   # تشغيل Vitest في وضع المراقبة
pnpm audit --prod # فحص الثغرات في حزم الإنتاج
```

الاختبارات موجودة في `src/test/` وتغطي:

- اللغة والاتجاه (`lang` / `dir`) في `App` وi18n.
- تبديل الثيم وحفظه في `localStorage` وحالات التخزين المحظور.
- نموذج التواصل وبناء رابط `mailto:` والنسخ إلى الحافظة.
- فتح وإغلاق عناصر FAQ.
- دورة حياة Canvas وإيقاف الرسم خارج الرؤية وتخزين الحدود والإعداد الخفيف.
- Navigation والتنقل عبر الروابط وتبديل اللغة.
- تطابق مفاتيح الترجمات وplaceholders بين اللغات الأربع.
- عدادات Statistics العشرية وقياسات Hero.

## المسار الأساسي (`base`) واسم المستودع

في `vite.config.ts` يُضبط المسار الأساسي هكذا:

```ts
base: process.env.VITE_BASE ?? '/FAISAL-LABS/',
```

القيمة الافتراضية `/FAISAL-LABS/` مطابقة لاسم المستودع `FAISAL-LABS` على GitHub Pages، فيكون الرابط:

```text
https://<username>.github.io/FAISAL-LABS/
```

- إذا كان اسم المستودع مختلفاً، مرّر `VITE_BASE` مطابقاً لاسمه مع الشرطة المائلة في البداية والنهاية:
  - PowerShell: `$env:VITE_BASE='/repo-name/'; pnpm build`
  - Bash: `VITE_BASE=/repo-name/ pnpm build`
- عند استخدام **Custom Domain** اجعل القيمة `/`:
  - PowerShell: `$env:VITE_BASE='/'; pnpm build`
  - Bash: `VITE_BASE=/ pnpm build`

الأصول العامة مثل `public/favicon.png` تُنسخ إلى جذر `dist/`، ويُشار إليها في `index.html` بمسار نسبي `./favicon.png` ليعمل مع أي `base`.

## النشر على GitHub Pages

```bash
pnpm deploy:gh
```

هذا السكربت ينفذ خطوتين بوضوح:

1. `pnpm build`: يفحص TypeScript ويبني نسخة الإنتاج في `dist/`.
2. `gh-pages -d dist`: ينشر محتويات `dist/` إلى فرع `gh-pages`.

تأكد في إعدادات المستودع على GitHub من اختيار النشر من فرع `gh-pages` (المجلد `/`). نسخة الإنتاج تتضمن تلقائياً:

- `<meta http-equiv="Content-Security-Policy">` مع هاش SHA-256 لسكربت الثيم المضمّن (لأن GitHub Pages لا يدعم ترويسات HTTP مخصصة).
- تقسيم الحزم (`manualChunks`) إلى `react-vendor` و`framer-motion` و`i18n` و`icons`.
- ضغط أصول مثل `favicon.png` (1092×1024) مع الحفاظ على أبعادها وجودتها.

## التكامل المستمر والنشر التلقائي (GitHub Actions)

يوجد الـ workflow في `.github/workflows/ci.yml` ويعمل عند:

- الدفع (`push`) إلى الفرع `main`.
- طلبات السحب (`pull_request`) إلى الفرع `main`.
- التشغيل اليدوي (`workflow_dispatch`).

ويضم وظيفتين:

1. `quality`: تثبيت الحزم عبر `pnpm install --frozen-lockfile` ثم تشغيل `pnpm lint` و`pnpm typecheck` و`pnpm test` و`pnpm build` على Node.js 22 LTS (إصدار pnpm مأخوذ من `packageManager` في `package.json`)، ثم رفع مجلد `dist` كـ artifact.
2. `deploy`: يعمل بعد نجاح `quality` فقط عند الدفع إلى `main` أو التشغيل اليدوي من `main`، وينشر `dist` إلى فرع `gh-pages` باستخدام `GITHUB_TOKEN` وصلاحية `contents: write`.

يبقى إعداد GitHub Pages على المصدر **Deploy from a branch → `gh-pages` / (root)** كما هو موضح أعلاه، ويمكن دائماً النشر اليدوي عبر `pnpm deploy:gh`.

## بنية مختصرة

```text
public/            الأصول العامة (favicon.png)
src/
  components/      Navigation, ScrollProgress, ScrollToTop
  contexts/        ThemeContext
  locales/         ترجمات ar, en, ru, ja
  sections/        أقسام الصفحة (Hero, About, ..., Contact, FAQ, Footer)
  test/            إعداد واختبارات Vitest + Testing Library
  utils/helpers.ts دوال مساعدة مشتركة
  App.tsx          تجميع الأقسام وتحديث اللغة والاتجاه
  i18n.ts          إعداد i18next
  index.css        متغيرات الثيم وأنماط Tailwind
vite.config.ts     base وCSP وتقسيم الحزم وإعداد Vitest
```
