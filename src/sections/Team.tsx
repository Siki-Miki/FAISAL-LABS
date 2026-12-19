import React from 'react';
import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const Team: React.FC = () => {
  const { t } = useTranslation();

  const members = [
    {
      name: t('team.founder.name'),
      role: t('team.founder.role'),
      bio: t('team.founder.bio'),
      socials: {
        github: 'https://github.com/SikiMiki',
        linkedin: 'https://www.linkedin.com/in/ali-abboud-228578409/',
        twitter: 'https://x.com/alicoo_abboud',
      },
    },
  ];

  return (
    <section id="team" className="section-padding relative">
      <div className="container-main">
        {/* Header */}
        <SectionHeading
          label={t('team.label')}
          title={t('team.title')}
          subtitle={t('team.subtitle')}
        />

        {/* Team Grid - Centered for single member */}
        <div className="flex justify-center">
          {members.map((member) => (
            <Reveal
              key={member.name}
              y={40}
              duration={0.5}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl overflow-hidden max-w-md w-full group"
            >
              {/* Avatar Area */}
              <div className="relative h-64 surface-gradient flex items-center justify-center overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, var(--surface-glow) 0%, transparent 60%)',
                  }}
                />
                {/* Abstract avatar representation */}
                <div className="relative">
                  <div
                    className="w-28 h-28 rounded-full border-2 border-primary/40 flex items-center justify-center
                                    bg-gradient-to-br from-primary/20 to-transparent"
                  >
                    <span className="text-4xl font-bold text-primary">F</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/40" />
                <div className="absolute top-8 right-8 w-3 h-3 rounded-full bg-primary/20" />
                <div className="absolute bottom-6 left-8 w-2 h-2 rounded-full bg-primary/30" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-4">{member.role}</p>
                <p className="text-sm text-foreground leading-relaxed mb-6">{member.bio}</p>

                {/* Social Links */}
                <div className="flex justify-center gap-4">
                  <m.a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                               hover:bg-primary/30 transition-colors duration-300"
                    aria-label="GitHub"
                  >
                    <FiGithub className="w-5 h-5 text-foreground" aria-hidden="true" />
                  </m.a>
                  <m.a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                               hover:bg-primary/30 transition-colors duration-300"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin className="w-5 h-5 text-foreground" aria-hidden="true" />
                  </m.a>
                  <m.a
                    href={member.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                               hover:bg-primary/30 transition-colors duration-300"
                    aria-label="Twitter"
                  >
                    <FiTwitter className="w-5 h-5 text-foreground" aria-hidden="true" />
                  </m.a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
