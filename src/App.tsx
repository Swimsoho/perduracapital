/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutView } from './components/AboutView';
import { AiAdvisoryView } from './components/AiAdvisoryView';
import { CapitalView } from './components/CapitalView';
import { DisciplineView } from './components/DisciplineView';
import { CfoServicesView } from './components/CfoServicesView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { OverviewBriefModal } from './components/OverviewBriefModal';
import { ResourcesView } from './components/ResourcesView';
import { PageIndex } from './components/PageIndex';
import { PlatformShowcaseModal } from './components/PlatformVisuals';
import { PartnerInquirySection } from './components/PartnerInquirySection';
import { ProjectsView } from './components/ProjectsView';
import { EQUITY, REAL_ESTATE } from './data/disciplines';
import { LENDING } from './data/lending';
import type { ActiveView, InquiryTrack } from './data/perduraData';
import { ROUTES, SITE_URL, articleFromPath, articlePath, articleTitle, viewFromPath } from './data/routes';

const BRIEF_HASH = 'overview-brief';
const PLATFORM_HASH = 'platform-';
const platformFromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  return id.startsWith(PLATFORM_HASH) ? id.slice(PLATFORM_HASH.length) : null;
};

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() => viewFromPath(location.pathname));
  const [article, setArticle] = useState(() => articleFromPath(location.pathname));
  const [inquiryTrack, setInquiryTrack] = useState<InquiryTrack>('founder-succession');
  const [prefilledNote, setPrefilledNote] = useState('');
  // Closed on first render to match the prerendered HTML; the effect below opens them from the hash.
  const [briefOpen, setBriefOpen] = useState(false);
  const [platformSlug, setPlatformSlug] = useState<string | null>(null);

  // The address bar is the source of truth: page from the path, section/modal from the hash.
  const syncFromLocation = () => {
    setActiveView(viewFromPath(location.pathname));
    setArticle(articleFromPath(location.pathname));
    const id = decodeURIComponent(location.hash.slice(1));
    setBriefOpen(id === BRIEF_HASH);
    setPlatformSlug(platformFromHash());
    if (id === BRIEF_HASH || id.startsWith(PLATFORM_HASH)) return;
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Wait for the target page to render before scrolling to its section.
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const go = (url: string) => {
    if (url !== location.pathname + location.hash) history.pushState(null, '', url);
    syncFromLocation();
  };

  useEffect(() => {
    if (location.hash) syncFromLocation(); // deep link to a section
    // hashchange covers plain #links (section index, platform cards).
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    const { path, title, description } = article
      ? { path: articlePath(article), title: articleTitle(article), description: article.description }
      : ROUTES[activeView];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path);
  }, [activeView, article]);

  const handleNavigateView = (view: ActiveView, sectionId?: string) =>
    go(ROUTES[view].path + (sectionId ? `#${sectionId}` : ''));

  const handleStartInquiry = (track: InquiryTrack, note?: string) => {
    setInquiryTrack(track);
    if (note) {
      setPrefilledNote(note);
    }
    go(`${location.pathname}#partner`);
  };

  const openBrief = () => go(`${location.pathname}#${BRIEF_HASH}`);
  const closeBrief = () => {
    history.pushState(null, '', location.pathname);
    setBriefOpen(false);
    setPlatformSlug(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#192736]">
        <Navbar
          activeView={activeView}
          onNavigateView={handleNavigateView}
          onOpenInquiry={() =>
            handleStartInquiry(
              activeView === 'ai' || activeView === 'projects'
                ? 'ai-advisory'
                : activeView === 'cfo'
                ? 'cfo-services'
                : activeView === 'lending'
                ? 'business-financing'
                : activeView === 'realEstate'
                ? 'institutional-investor'
                : 'founder-succession'
            )
          }
        />

        <PageIndex pageKey={activeView + (article?.slug ?? '')} />

        <main className="flex-1">
          {activeView === 'home' && (
            <HomeView
              onNavigateView={handleNavigateView}
              onStartInquiry={handleStartInquiry}
              onOpenBrief={openBrief}
            />
          )}

          {activeView === 'capital' && (
            <CapitalView onNavigateView={handleNavigateView} onStartInquiry={handleStartInquiry} />
          )}

          {(activeView === 'equity' || activeView === 'realEstate' || activeView === 'lending') && (
            <DisciplineView
              key={activeView}
              page={activeView === 'equity' ? EQUITY : activeView === 'lending' ? LENDING : REAL_ESTATE}
              onNavigate={go}
              onNavigateView={handleNavigateView}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView
              onNavigateView={(view, sectionId) => handleNavigateView(view, sectionId)}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {activeView === 'ai' && (
            <AiAdvisoryView
              onNavigateView={(view) => handleNavigateView(view)}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {activeView === 'cfo' && (
            <CfoServicesView
              onNavigateView={(view) => handleNavigateView(view)}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {activeView === 'about' && <AboutView onNavigateView={handleNavigateView} />}

          {activeView === 'resources' && (
            <ResourcesView
              article={article}
              onNavigate={go}
              onNavigateView={handleNavigateView}
            />
          )}

          <PartnerInquirySection
            selectedTrack={inquiryTrack}
            prefilledNote={prefilledNote}
            onTrackChange={setInquiryTrack}
            onOpenBrief={openBrief}
          />
        </main>

        <Footer onNavigateView={handleNavigateView} />

        <OverviewBriefModal open={briefOpen} onClose={closeBrief} />
        <PlatformShowcaseModal
          slug={platformSlug}
          onClose={closeBrief}
          onOpenAll={() => handleNavigateView('projects', 'projects-catalog')}
          onStartInquiry={handleStartInquiry}
        />
      </div>
    </MotionConfig>
  );
}
