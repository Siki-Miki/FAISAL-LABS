import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

const ScrollProgress: React.FC = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.dir(i18n.resolvedLanguage ?? 'en') === 'rtl';
  const { scrollY, scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 100);
  });

  return (
    <m.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[3px] z-[60] ${
        isRTL ? 'origin-right' : 'origin-left'
      }`}
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
        background: isRTL
          ? 'linear-gradient(270deg, #388BFF, #A9D2FF)'
          : 'linear-gradient(90deg, #388BFF, #A9D2FF)',
        opacity: visible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.3 } }}
    />
  );
};

export default ScrollProgress;
