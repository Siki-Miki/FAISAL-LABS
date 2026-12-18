import { act, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/sections/InteractiveCanvas', () => ({
  default: () => null,
}));

import App from '@/App';
import i18n from '@/i18n';

describe('language and direction', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('maps languages to the correct text direction', () => {
    expect(i18n.dir('ar')).toBe('rtl');
    expect(i18n.dir('en')).toBe('ltr');
    expect(i18n.dir('ru')).toBe('ltr');
    expect(i18n.dir('ja')).toBe('ltr');
  });

  it('updates document lang and dir when the app language changes', async () => {
    await i18n.changeLanguage('ar');
    render(<App />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('ar');
      expect(document.documentElement.dir).toBe('rtl');
    });

    await act(async () => {
      await i18n.changeLanguage('en');
    });

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
      expect(document.documentElement.dir).toBe('ltr');
    });
  });
});
