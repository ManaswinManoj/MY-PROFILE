import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@/components/common/Icon';

export const LeadershipCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.06 }}
    className="relative flex-shrink-0 w-[270px] sm:w-[300px] rounded-lg bg-netflix-dark border border-border p-5"
    style={{ scrollSnapAlign: 'start' }}
    data-testid="leadership-card"
  >
    <div className="flex items-center justify-between mb-3">
      <span className="w-10 h-10 rounded-lg bg-netflix-red/15 flex items-center justify-center">
        <Icon name={item.icon} className="w-5 h-5 text-netflix-red" />
      </span>
      {item.year && <span className="text-xs text-muted-foreground">{item.year}</span>}
    </div>
    <h3 className="text-foreground font-semibold text-base leading-snug">{item.title}</h3>
    <p className="text-foreground/70 text-xs font-medium mb-2">{item.org}</p>
    <p className="text-foreground/60 text-xs leading-relaxed">{item.description}</p>
  </motion.div>
);

export default LeadershipCard;
