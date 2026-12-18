import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface ParticleProfile {
  name: 'full' | 'light';
  minParticles: number;
  maxParticles: number;
  areaPerParticle: number;
  maxDpr: number;
}

type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };

const PARTICLE_PROFILES: Record<ParticleProfile['name'], ParticleProfile> = {
  full: {
    name: 'full',
    minParticles: 24,
    maxParticles: 90,
    areaPerParticle: 12000,
    maxDpr: 2,
  },
  light: {
    name: 'light',
    minParticles: 14,
    maxParticles: 42,
    areaPerParticle: 22000,
    maxDpr: 1.5,
  },
};

const LINK_DISTANCE = 120;
const LINK_DISTANCE_SQ = LINK_DISTANCE * LINK_DISTANCE;
const MOUSE_RADIUS = 250;
const MOUSE_RADIUS_SQ = MOUSE_RADIUS * MOUSE_RADIUS;
const FRAME_INTERVAL = 1000 / 30;
const ALPHA_LEVELS = 8;

const detectParticleProfile = (): ParticleProfile => {
  const cores = navigator.hardwareConcurrency;
  const memory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
  const constrainedHardware =
    (typeof cores === 'number' && cores > 0 && cores <= 4) ||
    (typeof memory === 'number' && memory > 0 && memory <= 2);
  const compactViewport = window.innerWidth < 768 || window.innerHeight < 600;

  return constrainedHardware || compactViewport
    ? PARTICLE_PROFILES.light
    : PARTICLE_PROFILES.full;
};

const InteractiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let resizeRafId = 0;
    let rectRafId = 0;
    let lastFrameTime = 0;
    let running = false;
    const supportsIntersectionObserver = typeof IntersectionObserver !== 'undefined';
    let isVisible = !supportsIntersectionObserver;
    let interactionListenersAttached = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let profile = PARTICLE_PROFILES.full;
    let particles: Particle[] = [];
    let particleColor = '#ffffff';
    let lineColor = '147, 197, 253';
    const mouse = { x: null as number | null, y: null as number | null };
    const rect = { left: 0, top: 0, width: 0, height: 0 };
    const lineBuckets: number[][] = Array.from({ length: ALPHA_LEVELS }, () => []);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = motionQuery.matches;

    const readColors = () => {
      const style = getComputedStyle(canvas);
      const fallback = style.getPropertyValue('--color-text').trim() || '#ffffff';
      particleColor = style.getPropertyValue('--color-canvas-particle').trim() || fallback;
      lineColor = style.getPropertyValue('--color-canvas-line').trim() || '147, 197, 253';
    };

    const updateRect = () => {
      const bounds = canvas.getBoundingClientRect();
      rect.left = bounds.left;
      rect.top = bounds.top;
      rect.width = bounds.width;
      rect.height = bounds.height;
    };

    const initParticles = () => {
      const targetCount = Math.floor((width * height) / profile.areaPerParticle);
      const particleCount = Math.min(
        Math.max(targetCount, profile.minParticles),
        profile.maxParticles
      );
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
        });
      }
    };

    const queueLine = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      if (alpha <= 0.04) return;
      const index = Math.min(
        ALPHA_LEVELS - 1,
        Math.floor(alpha * (ALPHA_LEVELS - 1) + 0.5)
      );
      lineBuckets[index].push(x1, y1, x2, y2);
    };

    const draw = (step: number) => {
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * step;
        p.y += p.vy * step;

        if (p.x <= 0) {
          p.x = 0;
          p.vx = Math.abs(p.vx);
        } else if (p.x >= width) {
          p.x = width;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y <= 0) {
          p.y = 0;
          p.vy = Math.abs(p.vy);
        } else if (p.y >= height) {
          p.y = height;
          p.vy = -Math.abs(p.vy);
        }
      }

      ctx.fillStyle = particleColor;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.moveTo(p.x + p.radius, p.y);
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      }
      ctx.fill();

      for (let i = 0; i < lineBuckets.length; i++) {
        lineBuckets[i].length = 0;
      }

      const hasMouse = mouse.x !== null && mouse.y !== null;
      const mouseX = mouse.x ?? 0;
      const mouseY = mouse.y ?? 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < LINK_DISTANCE_SQ) {
            queueLine(p.x, p.y, p2.x, p2.y, 1 - Math.sqrt(distSq) / LINK_DISTANCE);
          }
        }

        if (hasMouse) {
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const distSq = dx * dx + dy * dy;

          if (distSq < MOUSE_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            queueLine(p.x, p.y, mouseX, mouseY, (1 - dist / MOUSE_RADIUS) * 0.5);
            p.x -= dx * 0.0015 * step;
            p.y -= dy * 0.0015 * step;
          }
        }
      }

      ctx.lineWidth = 0.8;
      ctx.strokeStyle = `rgba(${lineColor}, 1)`;
      for (let i = 1; i < lineBuckets.length; i++) {
        const bucket = lineBuckets[i];
        if (bucket.length === 0) continue;
        ctx.globalAlpha = i / (ALPHA_LEVELS - 1);
        ctx.beginPath();
        for (let k = 0; k < bucket.length; k += 4) {
          ctx.moveTo(bucket[k], bucket[k + 1]);
          ctx.lineTo(bucket[k + 2], bucket[k + 3]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const nextWidth = Math.max(1, Math.round(canvas.clientWidth));
      const nextHeight = Math.max(1, Math.round(canvas.clientHeight));
      const nextProfile = detectParticleProfile();
      const nextDpr = Math.min(window.devicePixelRatio || 1, nextProfile.maxDpr);

      if (
        nextWidth === width &&
        nextHeight === height &&
        nextDpr === dpr &&
        nextProfile.name === profile.name
      ) {
        return;
      }

      profile = nextProfile;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initParticles();
      if (!running && isVisible && !document.hidden) draw(0);
    };

    const scheduleRectUpdate = () => {
      if (rectRafId !== 0) return;
      rectRafId = requestAnimationFrame(() => {
        rectRafId = 0;
        updateRect();
      });
    };

    const scheduleLayout = () => {
      if (resizeRafId !== 0) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        if (rectRafId !== 0) {
          cancelAnimationFrame(rectRafId);
          rectRafId = 0;
        }
        updateRect();
        resize();
      });
    };

    const shouldAnimate = () => !isReducedMotion && isVisible && !document.hidden;

    const animate = (timestamp: number) => {
      if (!running) return;
      rafId = requestAnimationFrame(animate);

      if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
        draw(1);
        return;
      }

      const elapsed = timestamp - lastFrameTime;
      if (elapsed < FRAME_INTERVAL) return;

      lastFrameTime = timestamp;
      const step = Math.min(elapsed / (1000 / 60), 4);
      draw(step);
    };

    const start = () => {
      if (running || !shouldAnimate()) return;
      running = true;
      lastFrameTime = 0;
      rafId = requestAnimationFrame(animate);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        x >= 0 &&
        x <= rect.width &&
        y >= 0 &&
        y <= rect.height
      ) {
        mouse.x = x;
        mouse.y = y;
      } else {
        mouse.x = null;
        mouse.y = null;
      }
    };

    const attachInteractionListeners = () => {
      if (interactionListenersAttached) return;
      interactionListenersAttached = true;
      updateRect();
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('scroll', scheduleRectUpdate, { passive: true });
    };

    const detachInteractionListeners = () => {
      if (!interactionListenersAttached) return;
      interactionListenersAttached = false;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', scheduleRectUpdate);
      if (rectRafId !== 0) {
        cancelAnimationFrame(rectRafId);
        rectRafId = 0;
      }
      mouse.x = null;
      mouse.y = null;
    };

    const syncAnimation = () => {
      if (shouldAnimate()) {
        attachInteractionListeners();
        start();
        return;
      }

      detachInteractionListeners();
      stop();
      if (isVisible && !document.hidden) draw(0);
    };

    const handleVisibilityChange = () => {
      syncAnimation();
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      isReducedMotion = event.matches;
      syncAnimation();
    };

    const resizeObserver = new ResizeObserver(scheduleLayout);
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (!running && isVisible && !document.hidden) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    const intersectionObserver = supportsIntersectionObserver
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            const nextVisible = entry.isIntersecting;
            if (nextVisible === isVisible) return;
            isVisible = nextVisible;
            syncAnimation();
          },
          { rootMargin: '100px' }
        )
      : null;
    intersectionObserver?.observe(canvas);

    window.addEventListener('resize', scheduleLayout, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleReducedMotionChange);

    readColors();
    updateRect();
    resize();
    syncAnimation();

    return () => {
      stop();
      detachInteractionListeners();
      cancelAnimationFrame(resizeRafId);
      if (rectRafId !== 0) {
        cancelAnimationFrame(rectRafId);
      }
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', scheduleLayout);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute top-0 left-0 w-full h-full z-[1] pointer-events-none"
    />
  );
};

export default InteractiveCanvas;
