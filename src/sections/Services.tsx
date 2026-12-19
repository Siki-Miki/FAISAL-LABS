import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiShield, FiCpu, FiCode, FiCloud, FiRefreshCw, FiTrendingUp } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const Services: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: FiShield,
      title: t('services.cybersecurity.title'),
      description: t('services.cybersecurity.description'),
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: FiCpu,
      title: t('services.ai.title'),
      description: t('services.ai.description'),
      gradient: 'from-purple-500/20 to-blue-500/20',
    },
    {
      icon: FiCode,
      title: t('services.software.title'),
      description: t('services.software.description'),
      gradient: 'from-cyan-500/20 to-teal-500/20',
    },
    {
      icon: FiCloud,
      title: t('services.cloud.title'),
      description: t('services.cloud.description'),
      gradient: 'from-sky-500/20 to-blue-500/20',
    },
    {
      icon: FiRefreshCw,
      title: t('services.transformation.title'),
      description: t('services.transformation.description'),
      gradient: 'from-indigo-500/20 to-purple-500/20',
    },
    {
      icon: FiTrendingUp,
      title: t('services.research.title'),
      description: t('services.research.description'),
      gradient: 'from-emerald-500/20 to-cyan-500/20',
    },
  ];

  return (
    <section id="services" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(56,139,255,0.15) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container-main relative z-10">
        {/* Header */}
        <SectionHeading
          label={t('services.label')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              y={40}
              duration={0.6}
              delay={0.3 + index * 0.1}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group"
            >
              <div className="glass-card rounded-2xl p-8 h-full overflow-hidden relative">
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 
                              group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div
                    className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6
                                group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300"
                  >
                    <service.icon className="w-7 h-7 text-primary" aria-hidden="true" />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-sm text-primary leading-relaxed">{service.description}</p>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(circle at top right, rgba(56,139,255,0.15) 0%, transparent 70%)',
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
