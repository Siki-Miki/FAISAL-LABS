import React from 'react';
import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import InteractiveCanvas from './InteractiveCanvas';
import { getScrollBehavior } from '@/utils/helpers';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const companyLinks = [
    { key: 'about', href: '#about' },
    { key: 'services', href: '#services' },
    { key: 'projects', href: '#projects' },
    { key: 'team', href: '#team' },
  ];

  const resourceLinks = [
    { key: 'faq', href: '#faq' },
    { key: 'contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: getScrollBehavior() });
  };

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <InteractiveCanvas />
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse at center, var(--footer-glow) 0%, transparent 70%)' }}
      />

      <div className="container-main relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <m.h3
              whileHover={{ scale: 1.02 }}
              className="text-2xl font-bold text-foreground mb-4 cursor-default"
            >
              FAISAL <span className="text-primary">LABS</span>
            </m.h3>
            <p className="text-primary max-w-sm mb-6">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-3">
              <m.a
                href="https://github.com/SikiMiki"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                           hover:bg-primary/30 transition-colors duration-300"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5 text-foreground" aria-hidden="true" />
              </m.a>
              <m.a
                href="https://www.linkedin.com/in/ali-abboud-228578409/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                           hover:bg-primary/30 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5 text-foreground" aria-hidden="true" />
              </m.a>
              <m.a
                href="https://x.com/alicoo_abboud"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                           hover:bg-primary/30 transition-colors duration-300"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5 text-foreground" aria-hidden="true" />
              </m.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              {t('footer.headings.company')}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-foreground hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              {t('footer.headings.resources')}
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-foreground hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/60">
            {t('footer.rights')}
          </p>

          <div className="flex items-center gap-6">
            <m.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                         hover:bg-primary/30 transition-colors duration-300 ms-4"
              aria-label={t('scrollToTop')}
            >
              <FiArrowUp className="w-5 h-5 text-primary" aria-hidden="true" />
            </m.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
