import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, ChevronDown } from 'lucide-react';
import usePortfolioStore from '@/store/portfolioStore';
import { toDetail } from '@/data/portfolioData';
import { Icon, pressable } from '@/components/common/Icon';

export const ProjectCard = ({ project }) => {
  const openDetail = usePortfolioStore((s) => s.openDetail);
  const toggleMyList = usePortfolioStore((s) => s.toggleMyList);
  const inList = usePortfolioStore((s) => s.myList.some((i) => i.id === project.id));
  const detail = toDetail('project', project);

  return (
    <motion.div
      {...pressable(() => openDetail(detail))}
      aria-label={`${project.title}: open details`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="relative flex-shrink-0 w-[270px] sm:w-[300px] lg:w-[320px] rounded-md overflow-hidden bg-netflix-dark cursor-pointer group
        ring-2 ring-transparent hover:ring-foreground/25 focus-visible:ring-foreground focus:outline-none transition-all"
      style={{ scrollSnapAlign: 'start' }}
      data-testid="project-card"
    >
      <div className={`relative aspect-video bg-gradient-to-br ${project.gradient}`}>
        <Icon name={project.icon} className="absolute right-3 top-3 w-20 h-20 text-white/20" strokeWidth={1.2} />
        <span className="absolute top-2 left-2 text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/50 text-white">
          {project.badge}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-white text-base font-semibold leading-snug line-clamp-2">{project.title}</h3>
        </div>
      </div>

      <div className="p-3">
        <p className="text-foreground/70 text-xs leading-relaxed line-clamp-2 min-h-[2.5rem]">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
          {project.metrics.slice(0, 3).map((m) => (
            <span key={m.label} className="text-xs text-foreground/60">
              <span className="text-accent-green font-semibold">{m.value}</span> {m.label}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-wrap gap-1">
            {project.technologies.slice(0, 3).map((t) => (
              <span key={t} className="text-[10px] px-1.5 py-0.5 bg-accent text-foreground/80 rounded">{t}</span>
            ))}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); toggleMyList(detail); }}
              onKeyDown={(e) => e.stopPropagation()}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                inList ? 'border-foreground bg-foreground/20' : 'border-foreground/40 hover:border-foreground'
              }`}
              aria-label={inList ? 'Remove from My List' : 'Add to My List'}
              aria-pressed={inList}
              data-testid="project-mylist"
            >
              {inList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
            <span className="w-8 h-8 rounded-full border-2 border-foreground/40 flex items-center justify-center group-hover:border-foreground" aria-hidden="true">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
