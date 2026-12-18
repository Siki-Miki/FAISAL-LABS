import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
    <section id="projects" className="section-padding relative" ref={ref}>
      <div className="container-main">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-4"
          >
            {t('projects.label')}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5}}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
            style={{ letterSpacing: '-1.5px' }}
          >
            {t('projects.title')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-lg text-primary leading-relaxed"
          >
            {t('projects.subtitle')}
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5}}
              whileHover={{ y: -10 }}
              className="group relative glass-card rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <div
                  className="absolute inset-0 surface-gradient group-hover:scale-105 transition-transform duration-700"
                />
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

                <p className="text-sm text-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
