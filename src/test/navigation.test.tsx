import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Navigation from '@/components/Navigation';
import i18n from '@/i18n';

const renderNavigation = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <Navigation />
      </ThemeProvider>
    </I18nextProvider>
  );

describe('Navigation', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 0,
    });
  });

  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('renders navigation items and CTA as anchor links', () => {
    renderNavigation();

    expect(screen.getByRole('link', { name: 'Platform' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: 'Get Started' })).toHaveAttribute('href', '#contact');
  });

  it('initializes the scrolled state from window.scrollY', () => {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 120,
    });

    renderNavigation();

    expect(document.querySelector('nav')).toHaveClass('glass-nav');
  });

  it('locks body scroll, exposes aria-controls and closes the mobile menu on Escape', async () => {
    const user = userEvent.setup();
    renderNavigation();

    const toggle = screen.getByRole('button', { name: 'Toggle menu' });
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-menu')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(document.body.style.overflow).toBe('');
    });
  });

  it('closes the language dropdown when opening the mobile menu and vice versa', async () => {
    const user = userEvent.setup();
    renderNavigation();

    const langButton = screen.getByRole('button', { name: 'Change language' });
    const toggle = screen.getByRole('button', { name: 'Toggle menu' });

    await user.click(langButton);
    expect(langButton).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('language-menu')).toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => {
      expect(langButton).toHaveAttribute('aria-expanded', 'false');
      expect(document.getElementById('language-menu')).not.toBeInTheDocument();
    });

    await user.click(langButton);
    expect(langButton).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => {
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });
  });
});
