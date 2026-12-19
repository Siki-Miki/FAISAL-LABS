import React from 'react';
import { useTranslation } from 'react-i18next';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const Projects: React.FC = () => {
  const { t } = useTranslation();

  const projects = [
    {
      title: t('projects.items.shield.title'),
      description: t('projects.items.shield.description'),
      tags: ['AI', 'Cybersecurity', 'React'],
      color: '#388BFF',
    },
    {
      title: t('projects.items.nexus.title'),
      description: t('projects.items.nexus.description'),
      tags: ['Cloud', 'Zero-Trust', 'Node.js'],
      color: '#60A5FA',
    },
    {
      title: t('projects.items.cortex.title'),
      description: t('projects.items.cortex.description'),
      tags: ['Analytics', 'ML', 'Python'],
      color: '#A9D2FF',
    },
  ];

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-main">
        {/* Header */}
        <SectionHeading
          label={t('projects.label')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Reveal
              key={project.title}
              y={50}
              duration={0.5}
              whileHover={{ y: -10 }}
              className="group relative glass-card rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <div className="absolute inset-0 surface-gradient group-hover:scale-105 transition-transform duration-700" />
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${project.color}20 0%, transparent 60%)`,
                  }}
                />
                {/* Abstract pattern overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-primary/30 animate-pulse" />
                  <div className="absolute w-16 h-16 rounded-full border border-primary/20" />
                  <div className="absolute w-8 h-8 rounded-full bg-primary/10" />
                </div>
                <div className="absolute inset-0 surface-fade-top" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-foreground border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-sm text-foreground leading-relaxed">{project.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
