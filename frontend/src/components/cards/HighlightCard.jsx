import React from 'react';
import { motion } from 'framer-motion';
import usePortfolioStore from '@/store/portfolioStore';
import { Icon, pressable } from '@/components/common/Icon';

const kindLabel = { experience: 'EXPERIENCE', project: 'PROJECT', achievement: 'AWARD' };

// Netflix-style "Top 10" poster, built from CSS (no stock photos).
export const HighlightCard = ({ detail, rank }) => {
  const openDetail = usePortfolioStore((s) => s.openDetail);
  const headline = detail.metrics?.[0] || null;

  return (
    <motion.div
      {...pressable(() => openDetail(detail))}
      aria-label={`${detail.title}: open details`}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
      className="relative flex-shrink-0 flex items-end cursor-pointer group focus:outline-none"
      style={{ scrollSnapAlign: 'start' }}
      data-testid="highlight-card"
    >
      {rank && (
        <span
          aria-hidden="true"
          className="font-display text-[120px] sm:text-[150px] leading-[0.75] -mr-4 sm:-mr-5 text-transparent select-none"
          style={{ WebkitTextStroke: '3px hsl(0 0% 45%)' }}
        >
          {rank}
        </span>
      )}
      <div
        className={`relative w-[200px] sm:w-[230px] aspect-[3/4] rounded-md overflow-hidden bg-gradient-to-br ${detail.gradient}
          ring-2 ring-transparent group-hover:ring-foreground/40 group-focus-visible:ring-foreground transition-all`}
      >
        <Icon name={detail.icon} className="absolute -right-6 -top-4 w-36 h-36 text-white/15" strokeWidth={1} />
        <span className="absolute top-2 left-2 text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/50 text-white">
          {kindLabel[detail.kind]}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          {headline && (
            <p className="text-white text-2xl font-bold leading-none mb-1">
              {headline.value} <span className="text-xs font-medium text-white/70">{headline.label}</span>
            </p>
          )}
          <h3 className="text-white text-sm font-semibold leading-snug line-clamp-2">{detail.title}</h3>
          <p className="text-white/65 text-xs line-clamp-1 mt-0.5">{detail.subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default HighlightCard;
