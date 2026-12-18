import { render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/sections/InteractiveCanvas', () => ({
  default: () => null,
}));

import Hero from '@/sections/Hero';
import i18n from '@/i18n';

const renderHero = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <Hero />
    </I18nextProvider>
  );

describe('Hero', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('uses svh viewport sizing with a centered, full-width content layer', () => {
    const { container } = renderHero();
    const hero = container.querySelector('#hero');

    expect(hero).toBeInTheDocument();
    expect(hero).toHaveClass('min-h-svh', 'flex', 'items-center', 'w-full');
    expect(hero).not.toHaveClass('h-screen');

    const contentLayer = hero?.firstElementChild;
    expect(hero?.children).toHaveLength(1);
    expect(contentLayer).toHaveClass('relative', 'z-[3]', 'w-full');
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('does not render an empty transparent overlay', () => {
    const { container } = renderHero();
    const hero = container.querySelector('#hero');

    expect(hero?.querySelector('.bg-gradient-to-b')).toBeNull();
    expect(hero?.querySelector('.pointer-events-none')).toBeNull();
  });
});
