import { ArrowUpRight } from 'lucide-react';
import type { ActiveView } from '../data/perduraData';
import { linkProps } from '../data/routes';

interface FooterProps {
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
}

export function Footer({ onNavigateView }: FooterProps) {
  return (
    <footer className="bg-[#233343] text-[#EFECE6] border-t-2 border-t-[#B58453]">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#384C60]">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 mb-4">
              <img
                src="/assets/aistudio/perdura_shaded_logo_option2_transparent_d6b3bf2d.png"
                alt="Perdura Capital emblem"
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-editorial text-2xl font-semibold text-[#EFECE6] tracking-tight">
                Perdura Capital
              </span>
            </div>
            <p className="text-sm text-[#CBD5E1] max-w-sm leading-relaxed">
              Quietly compounding value over decades through permanent ownership, operational
              stewardship, financial intelligence, and governed AI execution.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#D6B084] mb-3">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li>
                <a
 {...linkProps(onNavigateView, 'capital')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Capital: Equity, Real Estate &amp; Lending
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'equity')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Equity Partnerships
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'realEstate')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Real Estate
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'lending')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Lending &amp; Business Financing
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'home', 'portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio &amp; Architecture
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'projects')}
                  className="hover:text-[#D6B084] transition-colors cursor-pointer"
                >
                  Projects &amp; Platforms
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'ai')}
                  className="hover:text-[#93C5FD] transition-colors cursor-pointer"
                >
                  AI Advisory
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'cfo')}
                  className="hover:text-[#6EE7B7] transition-colors cursor-pointer"
                >
                  Perdura CFO Services
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'home', 'leadership')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </a>
              </li>
              <li>
                <a
 {...linkProps(onNavigateView, 'resources')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Resources
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#D6B084] mb-3">
              Perdura Ecosystem Platforms
            </div>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href="https://perduracapital.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>perduracapital.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D6B084]" />
                </a>
              </li>
              <li>
                <a
                  href="https://app.perduracapital.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#93C5FD] transition-colors"
                >
                  <span>app.perduracapital.ai (AI Advisory)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#93C5FD]" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.perduracfo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors"
                >
                  <span>perduracfo.com (CFO Services)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6EE7B7]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9AB0C6]">
          <span>Perdura Group · Permanent Capital &amp; Advisory</span>
          <span>&copy; 2026 Perdura Capital. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
