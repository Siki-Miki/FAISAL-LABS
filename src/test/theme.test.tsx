import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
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
});
