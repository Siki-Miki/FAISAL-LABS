import React, { useRef, useState } from 'react';
import { m, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiCopy, FiMail, FiMapPin, FiSend } from 'react-icons/fi';

type SubmitStatus = 'idle' | 'awaitingEmail';
type CopyFeedback = 'idle' | 'email' | 'message' | 'error';

const CONTACT_EMAIL = 'hello@faisallabs.tech';

const openMailtoInSameTab = (mailtoUrl: string) => {
  const link = document.createElement('a');
  link.href = mailtoUrl;
  link.target = '_self';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to the legacy copy approach below.
    }
  }

  const textarea = document.createElement('textarea');
  const previousFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;

  try {
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
    previousFocus?.focus();
  }
};

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    const body = [
      `${t('contact.form.name')}: ${name}`,
      `${t('contact.form.email')}: ${email}`,
      '',
      message,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setCopyFeedback('idle');
    setStatus('awaitingEmail');
    openMailtoInSameTab(mailtoUrl);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRetry = () => {
    setCopyFeedback('idle');
    setStatus('idle');
  };

  const handleCopy = async (text: string, target: 'email' | 'message') => {
    const copied = await copyTextToClipboard(text);
    setCopyFeedback(copied ? target : 'error');
  };

  const handleCopyEmail = () => {
    void handleCopy(CONTACT_EMAIL, 'email');
  };

  const handleCopyMessage = () => {
    const messageText = [
      `${t('contact.form.subject')}: ${formData.subject.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');
    void handleCopy(messageText, 'message');
  };

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">
              {t('contact.label')}
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 tracking-heading">
              {t('contact.title')}
            </h2>

            <p className="text-lg text-primary mb-10 max-w-md">
              {t('contact.subtitle')}
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiMail className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-primary/60 uppercase tracking-wider mb-1">
                    {t('contact.info.emailLabel')}
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-foreground font-medium hover:text-primary transition-colors duration-300"
                  >
                    {t('contact.info.email')}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiMapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-primary/60 uppercase tracking-wider mb-1">
                    {t('contact.info.locationLabel')}
                  </p>
                  <p className="text-foreground font-medium">{t('contact.info.location')}</p>
                </div>
              </div>
            </div>
          </m.div>

          {/* Right - Form */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-primary mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    autoComplete="name"
                    className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-primary/20
                               text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50
                               focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                    placeholder={t('contact.form.placeholders.name')}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm text-primary mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    autoComplete="email"
                    className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-primary/20
                               text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50
                               focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                    placeholder={t('contact.form.placeholders.email')}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm text-primary mb-2">
                  {t('contact.form.subject')}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-primary/20
                             text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50
                             focus:ring-1 focus:ring-primary/30 transition-all duration-300"
                  placeholder={t('contact.form.placeholders.subject')}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm text-primary mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-primary/20
                             text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50
                             focus:ring-1 focus:ring-primary/30 transition-all duration-300 resize-none"
                  placeholder={t('contact.form.placeholders.message')}
                />
              </div>

              <div
                className={
                  status === 'awaitingEmail'
                    ? 'rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm text-foreground space-y-3'
                    : 'sr-only'
                }
              >
                <div role="status" aria-live="polite" className="space-y-1">
                  {status === 'awaitingEmail' && (
                    <>
                      <p>{t('contact.form.guidance')}</p>
                      <p className="min-h-[1rem] text-xs text-primary">
                        {copyFeedback === 'email' && t('contact.form.copiedEmail')}
                        {copyFeedback === 'message' && t('contact.form.copiedMessage')}
                        {copyFeedback === 'error' && t('contact.form.copyFailed')}
                      </p>
                    </>
                  )}
                </div>
                {status === 'awaitingEmail' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10
                                 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20
                                 transition-colors duration-300"
                    >
                      <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                      {t('contact.form.copyEmail')}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10
                                 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20
                                 transition-colors duration-300"
                    >
                      <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                      {t('contact.form.copyMessage')}
                    </button>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="px-2 py-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      {t('contact.form.retry')}
                    </button>
                  </div>
                )}
              </div>

              <m.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={status === 'idle' ? { scale: 1.02 } : undefined}
                whileTap={status === 'idle' ? { scale: 0.98 } : undefined}
                className="w-full btn-primary flex items-center justify-center gap-2
                           disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <FiSend className="w-4 h-4" aria-hidden="true" />
                {t('contact.form.submit')}
              </m.button>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
