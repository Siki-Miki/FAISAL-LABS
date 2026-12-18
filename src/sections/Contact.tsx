import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';

type SubmitStatus = 'idle' | 'awaitingEmail';

const CONTACT_EMAIL = 'hello@faisallabs.tech';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    const body = [
      `${t('contact.form.name')}: ${formData.name}`,
      `${t('contact.form.email')}: ${formData.email}`,
      '',
      formData.message,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;

    setStatus('awaitingEmail');
    window.location.href = mailtoUrl;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRetry = () => {
    setStatus('idle');
  };

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">
              {t('contact.label')}
            </p>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
              style={{ letterSpacing: '-1.5px' }}
            >
              {t('contact.title')}
            </h2>

            <p className="text-lg text-primary mb-10 max-w-md">
              {t('contact.subtitle')}
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiMail className="w-5 h-5 text-primary" />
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
                  <FiMapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-primary/60 uppercase tracking-wider mb-1">
                    {t('contact.info.locationLabel')}
                  </p>
                  <p className="text-foreground font-medium">{t('contact.info.location')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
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
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-primary/20
                             text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50
                             focus:ring-1 focus:ring-primary/30 transition-all duration-300 resize-none"
                  placeholder={t('contact.form.placeholders.message')}
                />
              </div>

              <div aria-live="polite" role="status">
                {status === 'awaitingEmail' && (
                  <div className="rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm text-foreground space-y-2">
                    <p>{t('contact.form.guidance')}</p>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="text-primary font-medium hover:underline"
                    >
                      {t('contact.form.retry')}
                    </button>
                  </div>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={status === 'idle' ? { scale: 1.02 } : undefined}
                whileTap={status === 'idle' ? { scale: 0.98 } : undefined}
                className="w-full btn-primary flex items-center justify-center gap-2
                           disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <FiSend className="w-4 h-4" />
                {t('contact.form.submit')}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
