/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AiAdvisoryView } from './components/AiAdvisoryView';
import { CapitalOverview } from './components/CapitalOverview';
import { CfoServicesView } from './components/CfoServicesView';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OverviewBriefModal } from './components/OverviewBriefModal';
import { PartnerInquirySection } from './components/PartnerInquirySection';
import { ProjectsView } from './components/ProjectsView';
import type { ActiveView, InquiryTrack } from './data/perduraData';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('capital');
  const [inquiryTrack, setInquiryTrack] = useState<InquiryTrack>('founder-succession');
  const [prefilledNote, setPrefilledNote] = useState('');
  const [briefOpen, setBriefOpen] = useState(false);

  const handleNavigateView = (view: ActiveView, sectionId?: string) => {
    setActiveView(view);

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartInquiry = (track: InquiryTrack, note?: string) => {
    setInquiryTrack(track);
    if (note) {
      setPrefilledNote(note);
    }
    const partnerEl = document.getElementById('partner');
    if (partnerEl) {
      partnerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
                : 'founder-succession'
            )
          }
        />

        <main className="flex-1">
          {activeView === 'capital' && (
            <CapitalOverview
              onNavigateView={(view) => handleNavigateView(view)}
              onStartInquiry={handleStartInquiry}
              onOpenBrief={() => setBriefOpen(true)}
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

          <PartnerInquirySection
            selectedTrack={inquiryTrack}
            prefilledNote={prefilledNote}
            onTrackChange={setInquiryTrack}
            onOpenBrief={() => setBriefOpen(true)}
          />
        </main>

        <Footer onNavigateView={handleNavigateView} />

        <OverviewBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} />
      </div>
    </MotionConfig>
  );
}
