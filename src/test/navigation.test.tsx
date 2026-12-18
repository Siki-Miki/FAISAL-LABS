import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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
    document.getElementById('about')?.remove();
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

  it('updates the scrolled state when the window scrolls', () => {
    renderNavigation();
    const nav = document.querySelector('nav');
    expect(nav).not.toHaveClass('glass-nav');

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 120,
    });
    fireEvent.scroll(window);
    expect(nav).toHaveClass('glass-nav');

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 20,
    });
    fireEvent.scroll(window);
    expect(nav).not.toHaveClass('glass-nav');
  });

  it('scrolls to the target section and closes the mobile menu from a menu link', async () => {
    const aboutSection = document.createElement('section');
    aboutSection.id = 'about';
    const scrollIntoView = vi.fn();
    Object.defineProperty(aboutSection, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    });
    document.body.appendChild(aboutSection);
    const user = userEvent.setup();
    renderNavigation();

    const toggle = screen.getByRole('button', { name: 'Toggle menu' });
    await user.click(toggle);

    const menu = document.getElementById('mobile-menu');
    expect(menu).toBeInTheDocument();

    await user.click(within(menu as HTMLElement).getByRole('link', { name: 'Platform' }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => {
      expect(document.body.style.overflow).toBe('');
    });
  });

  it('scrolls to the top when the logo is clicked', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const user = userEvent.setup();
    renderNavigation();

    await user.click(screen.getByRole('link', { name: 'FAISAL LABS' }));

    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('changes the language and closes the language dropdown on selection or Escape', async () => {
    const user = userEvent.setup();
    renderNavigation();

    const langButton = screen.getByRole('button', { name: 'Change language' });
    await user.click(langButton);
    await user.click(screen.getByRole('button', { name: /Русский/ }));

    await waitFor(() => {
      expect(i18n.resolvedLanguage).toBe('ru');
      expect(langButton).toHaveAttribute('aria-expanded', 'false');
      expect(document.getElementById('language-menu')).not.toBeInTheDocument();
    });

    const ruLangButton = screen.getByRole('button', { name: 'Сменить язык' });
    await user.click(ruLangButton);
    expect(ruLangButton).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(ruLangButton).toHaveAttribute('aria-expanded', 'false');
      expect(document.getElementById('language-menu')).not.toBeInTheDocument();
    });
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
