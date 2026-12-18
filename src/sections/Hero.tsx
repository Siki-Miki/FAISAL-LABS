import React from 'react';
import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';
// 1. استدعاء الأنميشن من الملف المشترك
import InteractiveCanvas from './InteractiveCanvas';
import { getScrollBehavior } from '@/utils/helpers';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section 
      id="hero" 
      className="relative w-full h-screen overflow-hidden bg-transparent text-[var(--color-text)] transition-colors duration-500"
    >
      {/* 2. وضع الكومبوننت الجديد هنا ليكون في الخلفية */}
      <InteractiveCanvas />

      <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-b from-transparent to-transparent" />

      {/* Content Layer */}
      <div className="relative z-[3] h-full flex items-center">
        <div className="container mx-auto px-6 md:px-12">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm md:text-base uppercase tracking-[0.3em] text-[var(--color-primary)] mb-4 md:mb-6 font-semibold"
            >
              FAISAL LABS
            </m.p>

            <m.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[var(--color-text)] leading-[1.05] tracking-tight mb-6 md:mb-8 transition-colors duration-500"
            >
              {t('hero.headline')}
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-[hsl(var(--muted-foreground))] max-w-xl mb-8 md:mb-10 leading-relaxed transition-colors duration-500"
            >
              {t('hero.subtitle')}
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <m.a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('services')
                    ?.scrollIntoView({ behavior: getScrollBehavior() });
                }}
                className="btn-primary"
              >
                {t('hero.ctaPrimary')}
              </m.a>
              <m.a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('about')
                    ?.scrollIntoView({ behavior: getScrollBehavior() });
                }}
                className="btn-ghost"
              >
                {t('hero.ctaSecondary')}
              </m.a>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
