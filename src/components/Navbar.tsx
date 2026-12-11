import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ActiveView } from '../data/perduraData';

interface NavbarProps {
  activeView: ActiveView;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onOpenInquiry: () => void;
}

export function Navbar({ activeView, onNavigateView, onOpenInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: ActiveView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  const navLinkClass = (
    isActive: boolean,
    accent: 'slate' | 'cobalt' | 'emerald' | 'bronze' = 'slate'
  ) => {
    const activeBorder =
      accent === 'cobalt'
        ? 'text-[#255387] border-[#255387]'
        : accent === 'emerald'
        ? 'text-[#1B4D45] border-[#1B4D45]'
        : accent === 'bronze'
        ? 'text-[#9E6330] border-[#9E6330]'
        : 'text-[#192736] border-[#9E6330]';

    return `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
      isActive
        ? activeBorder
        : 'text-[#4A5568] border-transparent hover:text-[#192736] hover:border-[#C49B6C]'
    } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A3B4C]`;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/95 backdrop-blur-sm border-b border-[#D8D1C5]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup using official transparent two-tone Perdura Capital mark + wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A3B4C]"
          aria-label="Perdura Capital Home"
        >
          <img
            src="/assets/aistudio/perdura_shaded_logo_option3_transparent_806c9d0b.png"
            alt=""
            className="h-8 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-editorial text-2xl font-semibold tracking-tight text-[#2A3B4C] whitespace-nowrap shrink-0">
            Perdura Capital
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleLinkClick('capital')}
            className={`${navLinkClass(activeView === 'capital', 'slate')} cursor-pointer`}
          >
            Capital
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('projects')}
            className={`${navLinkClass(activeView === 'projects', 'bronze')} cursor-pointer`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('ai')}
            className={`${navLinkClass(activeView === 'ai', 'cobalt')} cursor-pointer`}
          >
            AI Advisory
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('cfo')}
            className={`${navLinkClass(activeView === 'cfo', 'emerald')} cursor-pointer`}
          >
            CFO Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'leadership')}
            className={`${navLinkClass(false, 'slate')} cursor-pointer`}
          >
            Leadership
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('resources')}
            className={`${navLinkClass(activeView === 'resources', 'bronze')} cursor-pointer`}
          >
            Resources
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
          >
            Partner With Us
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#2A3B4C] border border-[#D8D1C5] rounded-sm hover:bg-[#EAE5DA] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D8D1C5] bg-[#F4F1EA] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick('capital')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#192736] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              Capital
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'portfolio')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#192736] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              Portfolio &amp; Ecosystem
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('projects')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#9E6330] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              Projects &amp; Platforms
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('ai')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#255387] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              AI Advisory
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('cfo')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#1B4D45] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              CFO Services
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'leadership')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#192736] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              Leadership
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('resources')}
              className="text-left min-h-[44px] px-2 text-base font-medium text-[#192736] hover:bg-[#EAE5DA] rounded-sm transition-colors cursor-pointer"
            >
              Resources
            </button>
            <div className="pt-3 mt-2 border-t border-[#D8D1C5]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] rounded-sm transition-colors cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
