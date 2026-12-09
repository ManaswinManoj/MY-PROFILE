import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Info, Mail, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';
import { Icon } from '@/components/common/Icon';

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7 + 5) % 100}%`,
  top: `${(i * 13 + 10) % 90}%`,
  duration: 3 + (i % 4),
  delay: (i % 3) * 0.6
}));

export const HeroBanner = ({ role }) => {
  const reduceMotion = useReducedMotion();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-end pb-24 sm:pb-28 overflow-hidden">
      {/* Background: pure CSS, no external image to download */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_35%,_hsl(0_84%_30%/_0.55)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_95%_90%,_hsl(199_89%_40%/_0.25)_0%,_transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at 70% 40%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black 0%, transparent 70%)'
          }}
        />
        <div className="hidden md:flex absolute right-[6%] top-1/2 -translate-y-1/2 items-center justify-center">
          <Icon name={role.icon} className="w-[34vw] max-w-[460px] h-auto text-foreground/[0.05]" strokeWidth={0.6} />
        </div>
        {!reduceMotion && (
          <div className="absolute inset-0 opacity-40">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="absolute w-1 h-1 bg-accent-blue rounded-full"
                style={{ left: p.left, top: p.top }}
                animate={{ y: [0, -40], opacity: [0.2, 0.9, 0.2] }}
                transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
              />
            ))}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 max-w-5xl pt-28">
        <motion.p
          key={role.id + '-badge'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-netflix-red/90 text-white text-[11px] sm:text-xs font-semibold tracking-wider rounded"
        >
          {role.badge}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-display tracking-wide text-foreground leading-none mb-3 text-shadow-netflix"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.p
          key={role.id + '-tagline'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-lg sm:text-2xl text-foreground/90 font-medium mb-5"
        >
          {role.tagline}
        </motion.p>

        <motion.dl
          key={role.id + '-stats'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3 max-w-3xl mb-6"
          data-testid="hero-stats"
        >
          {role.stats.map((s) => (
            <div key={s.label} className="border-l-2 border-netflix-red pl-3">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">{s.value}</dd>
              <dd className="text-xs sm:text-sm text-foreground/60">{s.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="text-sm sm:text-base text-foreground/70 max-w-2xl mb-8 leading-relaxed"
        >
          {personalInfo.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="inline-flex items-center h-12 px-6 rounded bg-foreground text-background font-semibold text-base hover:bg-foreground/85 transition-colors"
            data-testid="hero-resume"
          >
            <Download className="w-5 h-5 mr-2" /> Download Resume
          </a>
          <button
            type="button"
            onClick={() => scrollTo(role.primaryCta.target)}
            className="inline-flex items-center h-12 px-6 rounded bg-foreground/20 text-foreground font-semibold text-base hover:bg-foreground/30 backdrop-blur-sm transition-colors"
            data-testid="hero-primary-cta"
          >
            <Info className="w-5 h-5 mr-2" /> {role.primaryCta.label}
          </button>
          <div className="flex items-center gap-2 ml-0 sm:ml-2">
            <HeroIconLink href={`mailto:${personalInfo.email}`} label="Email" icon={Mail} />
            <HeroIconLink href={personalInfo.linkedin} label="LinkedIn" icon={Linkedin} external />
            <HeroIconLink href={personalInfo.github} label="GitHub" icon={Github} external />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HeroIconLink = ({ href, label, icon: IconCmp, external }) => (
  <a
    href={href}
    aria-label={label}
    title={label}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    className="w-12 h-12 rounded-full border border-foreground/30 flex items-center justify-center text-foreground/85 hover:text-foreground hover:border-foreground/70 hover:bg-foreground/10 transition-colors"
  >
    <IconCmp className="w-5 h-5" />
  </a>
);

export default HeroBanner;
