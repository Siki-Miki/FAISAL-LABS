import React from 'react';
import { useTranslation } from 'react-i18next';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const Technologies: React.FC = () => {
  const { t } = useTranslation();

  const techs = [
    { name: 'React', categoryKey: 'frontend' },
    { name: 'TypeScript', categoryKey: 'language' },
    { name: 'Python', categoryKey: 'aiml' },
    { name: 'TensorFlow', categoryKey: 'aiml' },
    { name: 'Node.js', categoryKey: 'backend' },
    { name: 'AWS', categoryKey: 'cloud' },
    { name: 'Docker', categoryKey: 'devops' },
    { name: 'Kubernetes', categoryKey: 'devops' },
    { name: 'Rust', categoryKey: 'systems' },
    { name: 'Go', categoryKey: 'backend' },
    { name: 'PostgreSQL', categoryKey: 'database' },
    { name: 'Redis', categoryKey: 'database' },
    { name: 'GraphQL', categoryKey: 'api' },
    { name: 'WebGL', categoryKey: 'graphics' },
    { name: 'Three.js', categoryKey: 'graphics' },
    { name: 'Tailwind CSS', categoryKey: 'frontend' },
  ];

  return (
    <section id="technologies" className="section-padding relative">
      <div className="container-main">
        {/* Header */}
        <SectionHeading
          label={t('technologies.label')}
          title={t('technologies.title')}
          subtitle={t('technologies.subtitle')}
        />

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {techs.map((tech) => (
            <Reveal
              key={tech.name}
              y={0}
              scale={0.8}
              duration={0.5}
              whileHover={{ scale: 1.05, y: -3 }}
              className="glass-card rounded-xl p-4 text-center group cursor-default"
            >
              <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {tech.name}
              </p>
              <p className="text-xs text-primary mt-1">
                {t(`technologies.categories.${tech.categoryKey}`)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
