import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiArrowUp } from 'react-icons/fi';
import { getScrollBehavior } from '@/utils/helpers';

const ScrollToTop: React.FC = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 end-8 z-50 w-12 h-12 rounded-full flex items-center justify-center
                     bg-primary text-primary-foreground shadow-lg shadow-primary/30
                     hover:bg-primary/90 transition-colors duration-300"
          aria-label={t('scrollToTop')}
        >
          <FiArrowUp className="w-5 h-5" aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
