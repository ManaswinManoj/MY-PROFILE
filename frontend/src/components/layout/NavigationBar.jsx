import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Repeat, FileText, Linkedin, Github, Mail, Check } from 'lucide-react';
import usePortfolioStore from '@/store/portfolioStore';
import { navItems, personalInfo, roles, getRole } from '@/data/portfolioData';
import { Icon } from '@/components/common/Icon';

const scrollToSection = (id) => {
  if (id === 'home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const NavigationBar = ({ onSearchClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const activeNav = usePortfolioStore((s) => s.activeNav);
  const setActiveNav = usePortfolioStore((s) => s.setActiveNav);
  const roleId = usePortfolioStore((s) => s.role);
  const setRole = usePortfolioStore((s) => s.setRole);
  const clearRole = usePortfolioStore((s) => s.clearRole);
  const role = getRole(roleId);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setIsMenuOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setIsMenuOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [isMenuOpen]);

  const go = (id) => { setActiveNav(id); scrollToSection(id); };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm' : 'bg-gradient-to-b from-background via-background/70 to-transparent'
      }`}
      aria-label="Main"
    >
      <div className="flex items-center justify-between px-4 sm:px-8 lg:px-12 h-16 lg:h-[68px]">
        <div className="flex items-center gap-6 lg:gap-10">
          <button
            type="button"
            onClick={() => go('home')}
            className="text-netflix-red font-display text-xl sm:text-2xl tracking-[0.15em] hover:opacity-80 transition-opacity"
          >
            MANASWIN
          </button>

          <div className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`text-sm transition-colors hover:text-foreground relative py-2 ${
                  activeNav === item.id ? 'text-foreground font-semibold' : 'text-foreground/70 font-medium'
                }`}
              >
                {item.label}
                {activeNav === item.id && (
                  <motion.span layoutId="activeNav" className="absolute bottom-0 left-0 right-0 h-0.5 bg-netflix-red" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onSearchClick}
            className="text-foreground/80 hover:text-foreground transition-colors p-1"
            aria-label="Search"
            data-testid="open-search"
          >
            <Search className="w-5 h-5" />
          </button>

          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-netflix-red text-white hover:bg-netflix-red-hover transition-colors"
          >
            <FileText className="w-3.5 h-3.5" /> Resume
          </a>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              className="flex items-center gap-2"
              aria-haspopup="menu"
              aria-expanded={isMenuOpen}
              aria-label={`Viewing as ${role.name}. Open profile menu`}
              data-testid="profile-menu"
            >
              <span className={`w-8 h-8 rounded bg-gradient-to-br ${role.bgClass} flex items-center justify-center`}>
                <Icon name={role.icon} className="w-4 h-4 text-white" />
              </span>
              <span className="hidden md:block text-xs text-foreground/70">{role.name}</span>
              <ChevronDown className={`w-4 h-4 text-foreground/70 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-72 bg-netflix-dark/95 backdrop-blur-md border border-border rounded-lg shadow-2xl overflow-hidden"
                >
                  <p className="px-4 pt-3 pb-1 text-[11px] uppercase tracking-wider text-muted-foreground">Viewing as</p>
                  <div className="pb-2">
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={r.id === roleId}
                        onClick={() => { setRole(r.id); setIsMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground/85 hover:bg-accent hover:text-foreground transition-colors"
                      >
                        <span className={`w-7 h-7 rounded bg-gradient-to-br ${r.bgClass} flex items-center justify-center shrink-0`}>
                          <Icon name={r.icon} className="w-3.5 h-3.5 text-white" />
                        </span>
                        <span className="flex-1 text-left">{r.name}</span>
                        {r.id === roleId && <Check className="w-4 h-4 text-accent-green" />}
                      </button>
                    ))}
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => { setIsMenuOpen(false); clearRole(); }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                    >
                      <Repeat className="w-4 h-4 ml-1.5 mr-1" /> Back to &ldquo;Who&apos;s watching?&rdquo;
                    </button>
                  </div>
                  <div className="py-2 border-t border-border">
                    <MenuLink icon={FileText} label="Download resume (PDF)" href={personalInfo.resumeUrl} download={personalInfo.resumeFileName} />
                    <MenuLink icon={Mail} label="Email Manaswin" href={`mailto:${personalInfo.email}`} />
                    <MenuLink icon={Linkedin} label="LinkedIn" href={personalInfo.linkedin} external />
                    <MenuLink icon={Github} label="GitHub" href={personalInfo.github} external />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="lg:hidden overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-4 px-4 pb-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`text-xs font-medium whitespace-nowrap transition-colors ${
                activeNav === item.id ? 'text-foreground' : 'text-foreground/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

const MenuLink = ({ icon: IconCmp, label, href, external, download }) => (
  <a
    role="menuitem"
    href={href}
    download={download}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:bg-accent hover:text-foreground transition-colors"
  >
    <IconCmp className="w-4 h-4" />
    <span>{label}</span>
  </a>
);

export default NavigationBar;
