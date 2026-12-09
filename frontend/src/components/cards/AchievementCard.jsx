import React from 'react';
import { motion } from 'framer-motion';
import usePortfolioStore from '@/store/portfolioStore';
import { toDetail } from '@/data/portfolioData';
import { Icon, pressable } from '@/components/common/Icon';

export const AchievementCard = ({ achievement, index }) => {
  const openDetail = usePortfolioStore((s) => s.openDetail);

  return (
    <motion.div
      {...pressable(() => openDetail(toDetail('achievement', achievement)))}
      aria-label={`${achievement.title}: open details`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.06 }}
      whileHover={{ scale: 1.02 }}
      className="relative flex-shrink-0 w-[300px] sm:w-[360px] lg:w-[400px] rounded-lg overflow-hidden cursor-pointer group
        ring-2 ring-transparent hover:ring-foreground/30 focus-visible:ring-foreground focus:outline-none transition-all"
      style={{ scrollSnapAlign: 'start' }}
      data-testid="achievement-card"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient}`} />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 p-5 sm:p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="px-2.5 py-1 bg-black/40 text-white text-[11px] font-bold rounded tracking-wider">{achievement.badge}</span>
          <Icon name={achievement.icon} className="w-7 h-7 text-white/60" />
        </div>
        <h3 className="text-white font-bold text-lg sm:text-xl leading-snug mb-1">{achievement.title}</h3>
        <p className="text-white/85 text-sm font-medium mb-3">{achievement.subtitle}</p>
        <p className="text-white/75 text-xs sm:text-sm mb-4 line-clamp-2">{achievement.description}</p>
        <div className="flex flex-wrap gap-2">
          {achievement.metrics.map((m) => (
            <span key={m} className="text-xs px-2.5 py-1 bg-black/30 text-white/90 rounded-full">{m}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AchievementCard;
