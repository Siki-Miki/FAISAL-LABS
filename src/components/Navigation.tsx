import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiMenu, FiX, FiSun, FiMoon, FiGlobe } from 'react-icons/fi';
import { useTheme } from '@/contexts/ThemeContext';
import { getScrollBehavior } from '@/utils/helpers';

const Navigation: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { toggleTheme, isDark } = useTheme();
  const [scrolled, setScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 50 : false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const currentLang = i18n.resolvedLanguage ?? 'en';
  const isRTL = i18n.dir(currentLang) === 'rtl';

  const navItems = [
    { key: 'platform', label: t('nav.platform'), href: '#about' },
    { key: 'solutions', label: t('nav.solutions'), href: '#services' },
    { key: 'research', label: t('nav.research'), href: '#projects' },
    { key: 'about', label: t('nav.about'), href: '#team' },
    { key: 'careers', label: t('nav.careers'), href: '#contact' },
  ];

  const languages = [
    { code: 'en', label: 'English', flag: 'EN' },
    { code: 'ar', label: 'العربية', flag: 'AR' },
    { code: 'ru', label: 'Русский', flag: 'RU' },
    { code: 'ja', label: '日本語', flag: 'JP' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((open) => !open);
    setLangDropdownOpen(false);
  };

  const toggleLangDropdown = () => {
    setLangDropdownOpen((open) => !open);
    setMobileMenuOpen(false);
  };

  const handleLangChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setLangDropdownOpen(false);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: getScrollBehavior() });
    }
    setMobileMenuOpen(false);
  };

  const handleAnchorClick = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <>
      <m.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav shadow-lg shadow-black/5' : 'bg-transparent'
        }`}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <m.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: getScrollBehavior() });
              }}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                FAISAL <span className="text-primary">LABS</span>
              </span>
            </m.a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <m.a
                  key={item.key}
                  href={item.href}
                  onClick={handleAnchorClick(item.href)}
                  className="text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  {item.label}
                </m.a>
              ))}
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <m.button
                type="button"
                onClick={toggleTheme}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-full flex items-center justify-center
                           bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
                aria-label={isDark ? t('aria.switchToLight') : t('aria.switchToDark')}
              >
                {isDark ? (
                  <FiSun className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                ) : (
                  <FiMoon className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                )}
              </m.button>

              {/* Language Switcher */}
              <div className="relative">
                <m.button
                  type="button"
                  onClick={toggleLangDropdown}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center
                             bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
                  aria-label={t('aria.changeLanguage')}
                  aria-expanded={langDropdownOpen}
                  aria-controls="language-menu"
                >
                  <FiGlobe className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                </m.button>

                <AnimatePresence>
                  {langDropdownOpen && (
                    <m.div
                      id="language-menu"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-2 end-0 min-w-[140px] rounded-lg overflow-hidden
                                 glass-nav shadow-xl border border-primary/20"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLangChange(lang.code)}
                          className={`w-full text-start px-4 py-2.5 text-sm transition-colors duration-200
                                     hover:bg-primary/20 flex items-center gap-3
                                     ${currentLang === lang.code ? 'text-primary bg-primary/10' : 'text-foreground'}`}
                        >
                          <span className="text-xs font-bold w-6 h-6 rounded-full bg-primary/20 
                                           flex items-center justify-center">
                            {lang.flag}
                          </span>
                          {lang.label}
                        </button>
                      ))}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CTA Button */}
              <m.a
                href="#contact"
                onClick={handleAnchorClick('#contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex btn-primary text-sm"
              >
                {t('nav.getStarted')}
              </m.a>

              {/* Mobile Menu Toggle */}
              <m.button
                type="button"
                onClick={toggleMobileMenu}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center
                           bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
                aria-label={t('aria.toggleMenu')}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? (
                  <FiX className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
                ) : (
                  <FiMenu className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
                )}
              </m.button>
            </div>
          </div>
        </div>
      </m.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-20 glass-nav lg:hidden"
          >
            <div className="container-main py-8 flex flex-col gap-6">
              {navItems.map((item, index) => (
                <m.a
                  key={item.key}
                  href={item.href}
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={handleAnchorClick(item.href)}
                  className="text-2xl font-medium text-foreground hover:text-primary transition-colors duration-300 text-start"
                >
                  {item.label}
                </m.a>
              ))}
              <m.a
                href="#contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={handleAnchorClick('#contact')}
                className="btn-primary mt-4 text-center"
              >
                {t('nav.getStarted')}
              </m.a>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Click outside to close lang dropdown */}
      {langDropdownOpen && (
        <div
          className="fixed inset-0 z-[45]"
          aria-hidden="true"
          onClick={() => setLangDropdownOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;
