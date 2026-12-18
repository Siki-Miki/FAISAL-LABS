import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CONTACT_EMAIL } from '@/constants/contact';
import Contact from '@/sections/Contact';
import i18n from '@/i18n';

const renderContact = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <Contact />
    </I18nextProvider>
  );

describe('Contact section', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('builds a mailto link, keeps the form actionable and allows resending', async () => {
    let clickedHref = '';
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(function (this: HTMLAnchorElement) {
        clickedHref = this.href;
      });
    const user = userEvent.setup();
    renderContact();

    const emailLink = screen.getByRole('link', { name: CONTACT_EMAIL });
    expect(emailLink).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);

    await user.type(screen.getByLabelText('Full Name'), 'Ali');
    await user.type(screen.getByLabelText('Email Address'), 'ali@example.com');
    await user.type(screen.getByLabelText('Subject'), 'Security audit');
    await user.type(screen.getByLabelText('Your Message'), 'Please contact me.');
    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(clickedHref).toContain(`mailto:${CONTACT_EMAIL}?subject=Security%20audit`);
    const decodedHref = decodeURIComponent(clickedHref);
    expect(decodedHref).toContain('Full Name: Ali');
    expect(decodedHref).toContain('Email Address: ali@example.com');
    expect(decodedHref).toContain('Please contact me.');
    expect(
      screen.getByText(/Your email app will open with your message ready to send/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();

    await user.clear(screen.getByLabelText('Subject'));
    await user.type(screen.getByLabelText('Subject'), 'Updated audit');
    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    expect(clickSpy).toHaveBeenCalledTimes(2);
    expect(clickedHref).toContain(`mailto:${CONTACT_EMAIL}?subject=Updated%20audit`);
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();
    expect(
      screen.queryByText(/Your email app will open with your message ready to send/i)
    ).not.toBeInTheDocument();
  });

  it('copies the shared contact email to the clipboard', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    renderContact();

    await user.type(screen.getByLabelText('Full Name'), 'Ali');
    await user.type(screen.getByLabelText('Email Address'), 'ali@example.com');
    await user.type(screen.getByLabelText('Subject'), 'Hello');
    await user.type(screen.getByLabelText('Your Message'), 'Test');
    await user.click(screen.getByRole('button', { name: 'Send Message' }));
    await user.click(screen.getByRole('button', { name: 'Copy email address' }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
      expect(screen.getByText('Email address copied to clipboard.')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(screen.queryByText('Email address copied to clipboard.')).not.toBeInTheDocument();
  });
});
