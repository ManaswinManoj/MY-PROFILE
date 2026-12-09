import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { Icon } from '@/components/common/Icon';

export const EducationCard = ({ education, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.35, delay: Math.min(index, 4) * 0.06 }}
    className="relative flex-shrink-0 w-[280px] sm:w-[320px] min-h-[200px] rounded-lg overflow-hidden"
    style={{ scrollSnapAlign: 'start' }}
    data-testid="education-card"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${education.gradient}`} />
    <div className="absolute inset-0 bg-black/25" />
    <div className="relative z-10 p-5 h-full flex flex-col">
      <Icon name={education.icon} className="w-8 h-8 text-white/80 mb-3" />
      <h3 className="text-white font-semibold text-base leading-snug mb-1">{education.title}</h3>
      <p className="text-white/85 text-sm font-medium mb-3">{education.institution}</p>
      <div className="mt-auto space-y-1 text-white/70 text-xs">
        <p className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{education.dateRange}</p>
        <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{education.location}</p>
        <p className="text-white/60 line-clamp-2">{education.focus}</p>
      </div>
    </div>
  </motion.div>
);

export default EducationCard;
