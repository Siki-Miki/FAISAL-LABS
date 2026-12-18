import React, { useEffect } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollToTop from '@/components/ScrollToTop';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Technologies from '@/sections/Technologies';
import Statistics from '@/sections/Statistics';
import Projects from '@/sections/Projects';
import Team from '@/sections/Team';
import Testimonials from '@/sections/Testimonials';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

const fontClassByLanguage: Record<string, string> = {
  ar: 'font-cairo',
  ru: 'font-roboto',
  ja: 'font-noto-sans-jp',
  en: 'font-inter',
};

const App: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'en';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = i18n.dir(lang);
  }, [i18n, lang]);

  const fontClass = fontClassByLanguage[lang] ?? 'font-inter';

  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div className={fontClass}>
            <ScrollProgress />
            <Navigation />

            <main>
              <Hero />
              <About />
              <Services />
              <WhyChooseUs />
              <Technologies />
              <Statistics />
              <Projects />
              <Team />
              <Testimonials />
              <FAQ />
              <Contact />
            </main>

            <Footer />
            <ScrollToTop />
          </div>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
};

export default App;
