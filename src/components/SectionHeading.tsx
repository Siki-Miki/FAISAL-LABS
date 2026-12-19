import React from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
  labelClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  titleDelay?: number;
  subtitleDelay?: number;
}

const cx = (...classes: Array<string | false | undefined>) => classes.filter(Boolean).join(' ');

const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  className = 'text-center max-w-2xl mx-auto mb-16',
  labelClassName,
  titleClassName,
  subtitleClassName,
  titleDelay = 0.2,
  subtitleDelay = 0.4,
}) => (
  <div className={className}>
    <Reveal
      as="p"
      y={20}
      duration={0.6}
      className={cx('text-sm uppercase tracking-[0.3em] text-primary mb-4', labelClassName)}
    >
      {label}
    </Reveal>
    <Reveal
      as="h2"
      y={30}
      duration={0.8}
      delay={titleDelay}
      className={cx(
        'text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-heading',
        Boolean(subtitle) && 'mb-6',
        titleClassName
      )}
    >
      {title}
    </Reveal>
    {subtitle && (
      <Reveal
        as="p"
        y={20}
        duration={0.6}
        delay={subtitleDelay}
        className={cx('text-lg text-primary leading-relaxed', subtitleClassName)}
      >
        {subtitle}
      </Reveal>
    )}
  </div>
);

export { SectionHeading };
export default SectionHeading;
