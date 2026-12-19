import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { prefersReducedMotion } from '@/utils/helpers';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  isInView: boolean;
  precision?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  suffix = '',
  duration = 2,
  isInView,
  precision = 0,
}) => {
  const [count, setCount] = useState(0);
  const decimals = Math.max(0, Math.floor(precision));

  useEffect(() => {
    if (!isInView) return;

    let animationFrame: number;

    if (prefersReducedMotion()) {
      animationFrame = requestAnimationFrame(() => setCount(end));
      return () => cancelAnimationFrame(animationFrame);
    }

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = duration <= 0 ? 1 : Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Easing function (ease out cubic)
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(progress >= 1 ? end : eased * end);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return (
    <span className="tabular-nums">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const Statistics: React.FC = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: 47, suffix: '+', precision: 0, label: t('statistics.projects') },
    { value: 99.9, suffix: '%', precision: 1, label: t('statistics.uptime') },
    {
      value: 15,
      suffix: t('statistics.minutesUnit'),
      precision: 0,
      label: t('statistics.response'),
    },
    { value: 23, suffix: '', precision: 0, label: t('statistics.countries') },
  ];

  return (
    <section id="statistics" className="section-padding relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(56,139,255,0.03) 50%, transparent 100%)',
          }}
        />
      </div>

      <div className="container-main relative z-10">
        {/* Header */}
        <SectionHeading label={t('statistics.label')} title={t('statistics.title')} />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              y={40}
              duration={0.6}
              delay={0.3 + index * 0.15}
              className="text-center glass-card rounded-2xl p-8 md:p-10 group"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-blue mb-3">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  precision={stat.precision}
                  isInView={isInView}
                  duration={2}
                />
              </div>
              <p className="text-sm text-foreground uppercase tracking-wider">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export { AnimatedCounter };
export default Statistics;
