import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';

const ThemeProbe = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {`${theme}:${isDark ? 'dark' : 'light'}`}
    </button>
  );
};

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('applies the stored theme and toggles between dark and light', async () => {
    localStorage.setItem('faisal-labs-theme', 'dark');
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('dark:dark');
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('faisal-labs-theme')).toBe('dark');

    await user.click(button);

    expect(button).toHaveTextContent('light:light');
    expect(document.documentElement).toHaveClass('light');
    expect(document.documentElement).not.toHaveClass('dark');
    expect(document.documentElement.style.colorScheme).toBe('light');
    expect(localStorage.getItem('faisal-labs-theme')).toBe('light');
  });

  it('falls back to the system preference when storage reads throw', () => {
    const getItemSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage access is blocked', 'SecurityError');
    });

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    expect(screen.getByRole('button')).toHaveTextContent('light:light');
    expect(document.documentElement).toHaveClass('light');
    expect(document.documentElement.style.colorScheme).toBe('light');
    expect(getItemSpy).toHaveBeenCalledWith('faisal-labs-theme');
  });

  it('keeps theme switching working when storage reads and writes throw', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage access is blocked', 'SecurityError');
    });
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('light:light');

    await user.click(button);

    expect(button).toHaveTextContent('dark:dark');
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).not.toHaveClass('light');
    expect(document.documentElement.style.colorScheme).toBe('dark');
    expect(setItemSpy).toHaveBeenCalledWith('faisal-labs-theme', 'dark');
  });
});
