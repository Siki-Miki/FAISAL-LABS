import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiStar } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const Testimonials: React.FC = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: t('testimonials.items.sarah.name'),
      role: t('testimonials.items.sarah.role'),
      company: t('testimonials.items.sarah.company'),
      content: t('testimonials.items.sarah.content'),
      rating: 5,
    },
    {
      name: t('testimonials.items.marcus.name'),
      role: t('testimonials.items.marcus.role'),
      company: t('testimonials.items.marcus.company'),
      content: t('testimonials.items.marcus.content'),
      rating: 5,
    },
    {
      name: t('testimonials.items.aisha.name'),
      role: t('testimonials.items.aisha.role'),
      company: t('testimonials.items.aisha.company'),
      content: t('testimonials.items.aisha.content'),
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="container-main">
        {/* Header */}
        <SectionHeading
          label={t('testimonials.label')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Reveal
              key={testimonial.name}
              y={40}
              duration={0.5}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 md:p-8 group"
            >
              {/* Rating */}
              <div
                className="flex gap-1 mb-5"
                role="img"
                aria-label={t('testimonials.ratingLabel', {
                  rating: testimonial.rating,
                })}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <FiStar
                    key={i}
                    className="w-4 h-4 text-primary fill-primary"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10
                                flex items-center justify-center text-sm font-bold text-primary"
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-foreground text-sm font-medium">{testimonial.name}</p>
                  <p className="text-primary/60 text-xs">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
