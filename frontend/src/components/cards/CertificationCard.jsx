import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@/components/common/Icon';

export const CertificationCard = ({ certification, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay: Math.min(index, 4) * 0.05 }}
    className="relative flex-shrink-0 w-[240px] sm:w-[270px] rounded-lg overflow-hidden"
    style={{ scrollSnapAlign: 'start' }}
    data-testid="certification-card"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${certification.gradient}`} />
    <div className="absolute inset-0 bg-black/30" />
    <div className="relative z-10 p-5 flex items-start gap-3">
      <span className="w-10 h-10 shrink-0 rounded-full bg-black/30 flex items-center justify-center">
        <Icon name={certification.icon} className="w-5 h-5 text-white" />
      </span>
      <div>
        <h3 className="text-white font-semibold text-sm leading-snug">{certification.title}</h3>
        <p className="text-white/70 text-xs mt-1">{certification.provider}</p>
      </div>
    </div>
  </motion.div>
);

export default CertificationCard;
