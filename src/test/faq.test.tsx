import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { beforeEach, describe, expect, it } from 'vitest';
import FAQ from '@/sections/FAQ';
import i18n from '@/i18n';

const renderFAQ = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <FAQ />
    </I18nextProvider>
  );

describe('FAQ section', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('expands and collapses a question', async () => {
    const user = userEvent.setup();
    renderFAQ();

    const toggle = screen.getByRole('button', {
      name: 'What industries do you specialize in?',
    });
    const answer =
      'We work across fintech, healthcare, government, and critical infrastructure sectors. Our adaptive AI models are trained on diverse threat landscapes to provide industry-specific protection.';

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(answer)).not.toBeInTheDocument();

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(answer)).toBeInTheDocument();

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => {
      expect(screen.queryByText(answer)).not.toBeInTheDocument();
    });
  });
});
