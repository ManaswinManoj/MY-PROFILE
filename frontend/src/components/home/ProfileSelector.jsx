import React from 'react';
import { motion } from 'framer-motion';
import usePortfolioStore from '@/store/portfolioStore';
import { roles, personalInfo } from '@/data/portfolioData';
import { Icon } from '@/components/common/Icon';

export const ProfileSelector = () => {
  const setRole = usePortfolioStore((s) => s.setRole);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 sm:px-8 py-16">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(0_0%_12%)_0%,_hsl(0_0%_0%)_70%)]" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center mb-10 sm:mb-12"
      >
        <p className="text-netflix-red font-display text-2xl sm:text-3xl tracking-[0.2em] mb-6">MANASWIN</p>
        <h1 className="text-3xl sm:text-5xl font-medium text-foreground tracking-wide">Who&apos;s watching?</h1>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground">
          Pick a profile and the portfolio rearranges itself for you.
        </p>
      </motion.div>

      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="relative z-10 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-5 sm:gap-8 max-w-4xl"
      >
        {roles.map((role, index) => (
          <li key={role.id}>
            <motion.button
              type="button"
              data-testid={`profile-${role.id}`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.08 * index }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setRole(role.id)}
              className="group flex flex-col items-center gap-3 rounded-lg focus:outline-none"
            >
              <span
                className={`relative w-32 h-32 sm:w-40 sm:h-40 rounded-lg bg-gradient-to-br ${role.bgClass}
                  flex items-center justify-center overflow-hidden transition-all duration-300
                  group-hover:ring-4 group-hover:ring-foreground group-focus-visible:ring-4 group-focus-visible:ring-foreground`}
              >
                <Icon name={role.icon} className="w-14 h-14 sm:w-16 sm:h-16 text-white/90" strokeWidth={1.5} />
              </span>
              <span className="text-foreground/80 text-sm sm:text-base font-medium group-hover:text-foreground transition-colors">
                {role.name}
              </span>
              <span className="text-xs text-muted-foreground max-w-[160px] text-center leading-snug">
                {role.description}
              </span>
            </motion.button>
          </li>
        ))}
      </motion.ul>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 mt-12 text-xs text-muted-foreground text-center"
      >
        {personalInfo.headline} · {personalInfo.location}
      </motion.p>
    </div>
  );
};

export default ProfileSelector;
