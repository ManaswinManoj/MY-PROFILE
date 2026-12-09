import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@/components/common/Icon';

export const SkillCard = ({ skill, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay: Math.min(index, 4) * 0.05 }}
    className="relative flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[340px] rounded-lg overflow-hidden"
    style={{ scrollSnapAlign: 'start' }}
    data-testid="skill-card"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${skill.gradient}`} />
    <div className="absolute inset-0 bg-black/30" />
    <div className="relative z-10 p-5">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-10 rounded-lg bg-black/30 flex items-center justify-center">
          <Icon name={skill.icon} className="w-5 h-5 text-white" />
        </span>
        <div>
          <h3 className="text-white font-semibold text-lg leading-tight">{skill.category}</h3>
          <p className="text-white/60 text-xs">{skill.items.length} skills</p>
        </div>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {skill.items.map((s) => (
          <li key={s} className="text-xs px-2 py-1 bg-black/30 text-white/90 rounded">{s}</li>
        ))}
      </ul>
    </div>
  </motion.div>
);

export default SkillCard;
