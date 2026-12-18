import React, { useRef, useState } from 'react';
import { m, useInView, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiPlus, FiMinus } from 'react-icons/fi';

const FAQ: React.FC = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [
    {
      question: t('faq.questions.q1.question'),
      answer: t('faq.questions.q1.answer'),
    },
    {
      question: t('faq.questions.q2.question'),
      answer: t('faq.questions.q2.answer'),
    },
    {
      question: t('faq.questions.q3.question'),
      answer: t('faq.questions.q3.answer'),
    },
    {
      question: t('faq.questions.q4.question'),
      answer: t('faq.questions.q4.answer'),
    },
    {
      question: t('faq.questions.q5.question'),
      answer: t('faq.questions.q5.answer'),
    },
  ];

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding relative" ref={ref}>
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Header */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">
              {t('faq.label')}
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-heading">
              {t('faq.title')}
            </h2>
          </m.div>

          {/* Right - Questions */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {questions.map((item, index) => {
              const triggerId = `faq-trigger-${index}`;
              const panelId = `faq-panel-${index}`;
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    id={triggerId}
                    onClick={() => toggleQuestion(index)}
                    className="w-full flex items-center justify-between p-5 text-start group"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="text-foreground font-medium pe-4 group-hover:text-primary transition-colors duration-300">
                      {item.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <FiPlus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                  >
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5">
                            <div className="h-px bg-primary/10 mb-4" />
                            <p className="text-sm text-primary leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
