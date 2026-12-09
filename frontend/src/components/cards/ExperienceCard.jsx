import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ChevronRight, ArrowRight } from 'lucide-react';
import usePortfolioStore from '@/store/portfolioStore';
import { toDetail } from '@/data/portfolioData';
import { pressable } from '@/components/common/Icon';

export const ExperienceCard = ({ experience, index }) => {
  const openDetail = usePortfolioStore((s) => s.openDetail);

  return (
    <motion.div
      {...pressable(() => openDetail(toDetail('experience', experience)))}
      aria-label={`${experience.title} at ${experience.company}: open details`}
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.06 }}
      className="relative flex-shrink-0 w-[310px] sm:w-[380px] lg:w-[420px] min-h-[300px] rounded-lg overflow-hidden cursor-pointer group
        ring-2 ring-transparent hover:ring-foreground/30 focus-visible:ring-foreground focus:outline-none transition-all"
      style={{ scrollSnapAlign: 'start' }}
      data-testid="experience-card"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient}`} />
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 p-5 sm:p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded bg-black/40 text-white uppercase">{experience.type}</span>
          <span className="flex items-center gap-1 text-white/70 text-xs"><Calendar className="w-3 h-3" />{experience.dateRange}</span>
        </div>
        <h3 className="text-white font-semibold text-base sm:text-lg leading-snug">{experience.title}</h3>
        <p className="text-white/85 text-sm font-medium">{experience.company}</p>
        <p className="text-white/60 text-xs flex items-center gap-1 mt-0.5 mb-4">
          <MapPin className="w-3 h-3" />{experience.product}
        </p>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {experience.metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="bg-black/30 rounded px-2 py-1.5">
              <p className="text-white font-bold text-lg leading-none">{m.value}</p>
              <p className="text-white/65 text-[10px] leading-tight mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        <ul className="space-y-1.5 flex-1">
          {experience.achievements.slice(0, 2).map((a) => (
            <li key={a} className="flex items-start gap-1.5 text-white/85 text-xs sm:text-[13px] leading-snug">
              <ChevronRight className="w-3 h-3 mt-0.5 shrink-0 text-white/50" />
              <span className="line-clamp-2">{a}</span>
            </li>
          ))}
        </ul>

        <p className="mt-3 text-xs font-semibold text-white/80 flex items-center gap-1 group-hover:text-white">
          {experience.achievements.length > 2 ? `See all ${experience.achievements.length} highlights` : 'See details'}
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
