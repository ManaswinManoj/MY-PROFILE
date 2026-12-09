import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Check, Mail, ExternalLink, Github, ChevronRight } from 'lucide-react';
import usePortfolioStore from '@/store/portfolioStore';
import { personalInfo } from '@/data/portfolioData';
import { Icon } from '@/components/common/Icon';

export const DetailModal = () => {
  const detail = usePortfolioStore((s) => s.detail);
  const closeDetail = usePortfolioStore((s) => s.closeDetail);
  const toggleMyList = usePortfolioStore((s) => s.toggleMyList);
  const inList = usePortfolioStore((s) => !!detail && s.myList.some((i) => i.id === detail.id));
  const closeRef = useRef(null);

  useEffect(() => {
    if (!detail) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closeDetail(); };
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [detail, closeDetail]);

  const mailto = detail
    ? `mailto:${personalInfo.email}?subject=${encodeURIComponent(`About: ${detail.title}`)}`
    : '#';

  return (
    <AnimatePresence>
      {detail && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            onClick={closeDetail}
            aria-hidden="true"
          />
          <motion.div
            key="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-3 top-[5vh] bottom-[5vh] sm:inset-x-[8%] lg:inset-x-[18%] bg-netflix-dark rounded-lg overflow-hidden z-[61] flex flex-col shadow-2xl"
            data-testid="detail-modal"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeDetail}
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 flex items-center justify-center hover:bg-black transition-colors"
              aria-label="Close"
              data-testid="detail-close"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="overflow-y-auto flex-1">
              <div className={`relative px-6 sm:px-10 pt-14 pb-8 bg-gradient-to-br ${detail.gradient}`}>
                <Icon name={detail.icon} className="absolute right-6 top-6 w-32 h-32 text-white/15" strokeWidth={1} />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-netflix-dark/30 to-transparent" />
                <div className="relative">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {detail.meta.filter(Boolean).map((m) => (
                      <span key={m} className="text-[11px] px-2 py-0.5 rounded border border-white/30 text-white/85">{m}</span>
                    ))}
                  </div>
                  <h2 id="detail-title" className="text-2xl sm:text-4xl font-bold text-white leading-tight mb-1">{detail.title}</h2>
                  <p className="text-white/75 text-sm sm:text-base">{detail.subtitle}</p>

                  <div className="flex flex-wrap items-center gap-3 mt-5">
                    <button
                      type="button"
                      onClick={() => toggleMyList(detail)}
                      className="inline-flex items-center h-10 px-4 rounded border border-white/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                      aria-pressed={inList}
                      data-testid="detail-mylist"
                    >
                      {inList ? <Check className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                      {inList ? 'In My List' : 'Add to My List'}
                    </button>
                    <a
                      href={mailto}
                      className="inline-flex items-center h-10 px-4 rounded bg-white text-black text-sm font-semibold hover:bg-white/85 transition-colors"
                    >
                      <Mail className="w-4 h-4 mr-2" /> Ask Manaswin about this
                    </a>
                    {detail.links?.github && (
                      <a href={detail.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center h-10 px-4 rounded border border-white/50 text-white text-sm font-semibold hover:bg-white/10">
                        <Github className="w-4 h-4 mr-2" /> Code
                      </a>
                    )}
                    {detail.links?.demo && (
                      <a href={detail.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center h-10 px-4 rounded border border-white/50 text-white text-sm font-semibold hover:bg-white/10">
                        <ExternalLink className="w-4 h-4 mr-2" /> Live demo
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-10 py-6 space-y-7">
                {detail.description && (
                  <p className="text-foreground/80 text-sm sm:text-base leading-relaxed">{detail.description}</p>
                )}

                {detail.metrics?.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {detail.metrics.map((m) => (
                      <div key={m.label} className="bg-accent/60 rounded-lg p-3 text-center">
                        <p className="text-foreground text-xl sm:text-2xl font-bold">{m.value}</p>
                        <p className="text-foreground/60 text-xs mt-0.5">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {detail.bullets?.length > 0 && (
                  <div>
                    <h3 className="text-foreground font-semibold text-lg mb-3">What I did</h3>
                    <ul className="space-y-3">
                      {detail.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-foreground/80 text-sm leading-relaxed">
                          <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-netflix-red" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {detail.tags?.length > 0 && (
                  <div>
                    <h3 className="text-foreground font-semibold text-lg mb-3">
                      {detail.kind === 'achievement' ? 'Highlights' : 'Skills and tools'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {detail.tags.map((t) => (
                        <span key={t} className="px-3 py-1.5 bg-accent text-foreground/80 text-sm rounded-full">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DetailModal;
