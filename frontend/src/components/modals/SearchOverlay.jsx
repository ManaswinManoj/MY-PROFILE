import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import usePortfolioStore from '@/store/portfolioStore';
import { projects, experiences, skills, achievements, toDetail } from '@/data/portfolioData';

const has = (v, q) => (v || '').toLowerCase().includes(q);

export const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const openDetail = usePortfolioStore((s) => s.openDetail);

  useEffect(() => {
    if (!isOpen) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out = [];
    experiences.forEach((e) => {
      if (has(e.title, q) || has(e.company, q) || has(e.product, q) || e.technologies.some((t) => has(t, q)) || e.achievements.some((a) => has(a, q))) {
        out.push({ group: 'Experience', title: `${e.title}`, subtitle: `${e.company} · ${e.dateRange}`, detail: toDetail('experience', e) });
      }
    });
    projects.forEach((p) => {
      if (has(p.title, q) || has(p.category, q) || has(p.description, q) || p.technologies.some((t) => has(t, q))) {
        out.push({ group: 'Projects', title: p.title, subtitle: p.category, detail: toDetail('project', p) });
      }
    });
    achievements.forEach((a) => {
      if (has(a.title, q) || has(a.subtitle, q) || has(a.description, q)) {
        out.push({ group: 'Awards & Research', title: a.title, subtitle: a.subtitle, detail: toDetail('achievement', a) });
      }
    });
    skills.forEach((s) => {
      const hits = s.items.filter((i) => has(i, q));
      if (has(s.category, q) || hits.length) {
        out.push({ group: 'Skills', title: s.category, subtitle: (hits.length ? hits : s.items).slice(0, 5).join(' · '), section: 'skills' });
      }
    });
    return out;
  }, [query]);

  const groups = useMemo(() => {
    const g = {};
    results.forEach((r) => { (g[r.group] = g[r.group] || []).push(r); });
    return Object.entries(g);
  }, [results]);

  function handleClose() {
    setQuery('');
    onClose();
  }

  const pick = (r) => {
    handleClose();
    if (r.detail) {
      openDetail(r.detail);
    } else if (r.section) {
      setTimeout(() => document.getElementById(r.section)?.scrollIntoView({ behavior: 'smooth' }), 150);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search the portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-background/95 backdrop-blur-md z-[55]"
          data-testid="search-overlay"
        >
          <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="flex items-center gap-3 mb-8">
              <label className="relative flex-1">
                <span className="sr-only">Search</span>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="search"
                  placeholder="Try: Zomato, reconciliation, RAG, DRDO…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 rounded-md bg-accent/60 border border-border text-foreground text-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-netflix-red"
                  autoComplete="off"
                  data-testid="search-input"
                />
              </label>
              <button
                type="button"
                onClick={handleClose}
                className="w-12 h-12 rounded-full bg-accent flex items-center justify-center hover:bg-accent/80 transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="space-y-8 max-h-[75vh] overflow-y-auto scrollbar-hide pb-10">
              {query.trim() && results.length === 0 && (
                <p className="text-muted-foreground text-center py-8">No results for &ldquo;{query}&rdquo;</p>
              )}

              {groups.map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-foreground font-semibold text-lg mb-3">
                    {group} <span className="text-muted-foreground text-sm font-normal">({items.length})</span>
                  </h3>
                  <ul className="space-y-2">
                    {items.map((r) => (
                      <li key={`${group}-${r.title}`}>
                        <button
                          type="button"
                          onClick={() => pick(r)}
                          className="w-full flex items-center gap-4 p-3 bg-accent/30 rounded-lg hover:bg-accent/60 transition-colors text-left group"
                          data-testid="search-result"
                        >
                          <span className="flex-1 min-w-0">
                            <span className="block text-foreground font-medium truncate">{r.title}</span>
                            <span className="block text-muted-foreground text-sm truncate">{r.subtitle}</span>
                          </span>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {!query.trim() && (
                <div>
                  <h3 className="text-foreground font-semibold mb-4">Popular searches</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Zomato', 'Netflix', 'Reconciliation', 'PRD', 'NL-to-SQL', 'DRDO', 'UPI', 'Agentic AI'].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 bg-accent rounded-full text-foreground/80 hover:bg-accent/80 hover:text-foreground transition-colors text-sm"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
