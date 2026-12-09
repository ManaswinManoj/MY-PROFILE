import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import usePortfolioStore from '@/store/portfolioStore';

import NavigationBar from '@/components/layout/NavigationBar';
import Footer from '@/components/layout/Footer';
import ProfileSelector from '@/components/home/ProfileSelector';
import HeroBanner from '@/components/home/HeroBanner';
import ContentRow from '@/components/home/ContentRow';

import HighlightCard from '@/components/cards/HighlightCard';
import ExperienceCard from '@/components/cards/ExperienceCard';
import ProjectCard from '@/components/cards/ProjectCard';
import SkillCard from '@/components/cards/SkillCard';
import AchievementCard from '@/components/cards/AchievementCard';
import EducationCard from '@/components/cards/EducationCard';
import CertificationCard from '@/components/cards/CertificationCard';
import LeadershipCard from '@/components/cards/LeadershipCard';

import DetailModal from '@/components/modals/DetailModal';
import SearchOverlay from '@/components/modals/SearchOverlay';

import {
  roles, getRole, rowMeta, forRole, resolveRef,
  experiences, projects, skills, achievements, education, certifications, leadership
} from '@/data/portfolioData';

const VALID_ROLES = roles.map((r) => r.id);

// Read ?role=recruiter from the address bar, so a role-specific link can be shared.
const roleFromUrl = () => {
  try {
    const r = new URLSearchParams(window.location.search).get('role');
    return VALID_ROLES.includes(r) ? r : null;
  } catch {
    return null;
  }
};

const writeRoleToUrl = (roleId) => {
  try {
    const url = new URL(window.location.href);
    if (roleId) url.searchParams.set('role', roleId);
    else url.searchParams.delete('role');
    window.history.replaceState(null, '', url.toString());
  } catch { /* ignore */ }
};

const skillOrder = {
  recruiter: ['product', 'ai-ml', 'data', 'domain', 'tools'],
  pm: ['product', 'domain', 'data', 'ai-ml', 'tools'],
  engineer: ['ai-ml', 'data', 'tools', 'product', 'domain'],
  explorer: ['product', 'ai-ml', 'data', 'tools', 'domain']
};

const PortfolioPage = ({ roleId }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const myList = usePortfolioStore((s) => s.myList);
  const role = getRole(roleId);

  const renderRow = (key) => {
    const meta = rowMeta[key];
    let children = null;

    switch (key) {
      case 'highlights':
        children = role.highlights
          .map(resolveRef)
          .filter(Boolean)
          .map((d, i) => <HighlightCard key={`${d.kind}-${d.id}`} detail={d} rank={i + 1} />);
        break;
      case 'experience':
        children = forRole(experiences, roleId).map((exp, i) => (
          <ExperienceCard key={exp.id} experience={exp} index={i} />
        ));
        break;
      case 'projects':
        children = forRole(projects, roleId).map((p) => <ProjectCard key={p.id} project={p} />);
        break;
      case 'skills': {
        const order = skillOrder[roleId] || skillOrder.explorer;
        children = [...skills]
          .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
          .map((s, i) => <SkillCard key={s.id} skill={s} index={i} />);
        break;
      }
      case 'achievements':
        children = forRole(achievements, roleId).map((a, i) => (
          <AchievementCard key={a.id} achievement={a} index={i} />
        ));
        break;
      case 'leadership':
        children = leadership.map((l, i) => <LeadershipCard key={l.id} item={l} index={i} />);
        break;
      case 'education':
        children = education.map((e, i) => <EducationCard key={e.id} education={e} index={i} />);
        break;
      case 'certifications':
        children = certifications.map((c, i) => <CertificationCard key={c.id} certification={c} index={i} />);
        break;
      default:
        return null;
    }

    return (
      <section key={key} id={key === 'highlights' ? undefined : key} className="scroll-mt-24" data-row={key}>
        <ContentRow title={key === 'highlights' ? `Top Picks for ${role.name}s` : meta.title} icon={meta.icon}>
          {children}
        </ContentRow>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar onSearchClick={() => setIsSearchOpen(true)} />
      <HeroBanner role={role} />

      <main className="relative z-10 -mt-10 pb-16">
        {role.rows.map(renderRow)}

        {myList.length > 0 && (
          <section id="my-list" className="scroll-mt-24" data-row="my-list">
            <ContentRow title="My List" icon="➕">
              {myList.map((d, i) => <HighlightCard key={`list-${d.kind}-${d.id}`} detail={d} />)}
            </ContentRow>
          </section>
        )}
      </main>

      <Footer />
      <DetailModal />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};

const AppContent = () => {
  const role = usePortfolioStore((s) => s.role);
  const setRole = usePortfolioStore((s) => s.setRole);

  // A ?role= link wins over whatever was remembered.
  const [urlRole] = useState(roleFromUrl);
  const [synced, setSynced] = useState(false);
  useEffect(() => {
    if (urlRole) setRole(urlRole);
    setSynced(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the address bar in sync so the current view can be shared.
  useEffect(() => {
    if (!synced) return;
    writeRoleToUrl(role);
    window.scrollTo(0, 0);
  }, [role, synced]);

  const current = synced ? role : (urlRole || role);
  const activeRole = VALID_ROLES.includes(current) ? current : null;

  return (
    <AnimatePresence mode="wait">
      {!activeRole ? (
        <motion.div key="profile-selector" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <ProfileSelector />
        </motion.div>
      ) : (
        <motion.div key={`portfolio-${activeRole}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <PortfolioPage roleId={activeRole} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

function App() {
  return <AppContent />;
}

export default App;
