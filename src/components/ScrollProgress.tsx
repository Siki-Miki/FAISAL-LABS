import React, { useState } from 'react';
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

const ScrollProgress: React.FC = () => {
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
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
        background: 'linear-gradient(90deg, #388BFF, #A9D2FF)',
        opacity: visible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.3 } }}
    />
  );
};

export default ScrollProgress;
