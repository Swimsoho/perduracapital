import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, LineChart, Cpu } from 'lucide-react';
import type { ActiveView, InquiryTrack } from '../data/perduraData';

interface EcosystemVisualArchitectureProps {
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

export function EcosystemVisualArchitecture({
  onNavigateView,
  onStartInquiry,
}: EcosystemVisualArchitectureProps) {
  return (
    <div className="mb-12 space-y-8">
      <div className="bg-white border border-[#D8D1C5] border-t-2 border-t-[#2A3B4C] rounded-sm p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ECE7DC]">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#9E6330]">
              How Our Three Core Offerings Work Together
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111E2E] mt-1">
              One Integrated Engine: Permanent Capital, Financial Intelligence &amp; Governed AI
            </h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#2A3B4C] bg-[#F4F1EA] px-3 py-1.5 rounded-sm border border-[#D8D1C5] self-start lg:self-auto whitespace-nowrap">
            Click any offering card below to explore
          </span>
        </div>

        {/* SVG Architectural Flow Connector (Desktop Visual) */}
        <div className="hidden lg:block mb-6">
          <svg
            viewBox="0 0 1080 96"
            className="w-full h-auto"
            role="img"
            aria-label="Perdura three-offering architecture flow connecting Permanent Capital, Perdura CFO, and Perdura AI Advisory"
          >
            <line x1="180" y1="48" x2="900" y2="48" stroke="#D8D1C5" strokeWidth="2" />
            <line x1="180" y1="48" x2="540" y2="48" stroke="#1B4D45" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1="540" y1="48" x2="900" y2="48" stroke="#255387" strokeWidth="2.5" strokeDasharray="6 4" />

            <g>
              <rect x="60" y="20" width="240" height="56" rx="3" fill="#2A3B4C" />
              <text x="180" y="44" textAnchor="middle" className="fill-[#E2BD82] text-[10px] font-mono font-semibold">
                01 · PERMANENT EQUITY
              </text>
              <text x="180" y="62" textAnchor="middle" className="fill-white text-[13px] font-semibold">
                Perdura Capital &amp; Real Assets
              </text>
            </g>

            <polygon points="354,48 342,42 342,54" fill="#1B4D45" />

            <g>
              <rect x="420" y="20" width="240" height="56" rx="3" fill="#1B4D45" />
              <text x="540" y="44" textAnchor="middle" className="fill-[#A7F3D0] text-[10px] font-mono font-semibold">
                02 · FINANCIAL FOUNDATION
              </text>
              <text x="540" y="62" textAnchor="middle" className="fill-white text-[13px] font-semibold">
                Perdura CFO Intelligence
              </text>
            </g>

            <polygon points="714,48 702,42 702,54" fill="#255387" />

            <g>
              <rect x="780" y="20" width="240" height="56" rx="3" fill="#255387" />
              <text x="900" y="44" textAnchor="middle" className="fill-[#BFDBFE] text-[10px] font-mono font-semibold">
                03 · OPERATIONAL SCALE
              </text>
              <text x="900" y="62" textAnchor="middle" className="fill-white text-[13px] font-semibold">
                Perdura AI Advisory
              </text>
            </g>
          </svg>
        </div>

        {/* 3 Fully Clickable Primary Offering Cards with Subtle Lift & Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="button"
            tabIndex={0}
            onClick={() =>
              onStartInquiry(
                'founder-succession',
                'Exploring permanent capital acquisition or founder partnership with Perdura Capital.'
              )
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onStartInquiry(
                  'founder-succession',
                  'Exploring permanent capital acquisition or founder partnership with Perdura Capital.'
                );
              }
            }}
            className="group text-left p-6 bg-[#FAF8F4] border border-[#D8D1C5] border-t-4 border-t-[#2A3B4C] hover:border-[#2A3B4C] hover:shadow-md transition-shadow duration-150 rounded-sm flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2A3B4C]">
                  <Layers className="w-4 h-4 text-[#9E6330]" />
                  <span>01 · Acquisitions &amp; HoldCo</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#9E6330]">
                  perduracapital.com
                </span>
              </div>

              <h4 className="font-editorial text-2xl font-bold text-[#111E2E] mb-2">
                Perdura Capital
              </h4>
              <p className="text-sm text-[#3D4858] leading-relaxed mb-4">
                Permanent equity acquisitions of essential mid-market operating businesses and
                complementary off-market commercial real estate.
              </p>

              <div className="space-y-1.5 text-xs text-[#4A5568] border-t border-[#E5DFD2] pt-3 mb-5">
                <div>
                  <strong className="text-[#111E2E]">Who it serves:</strong> Founders seeking
                  permanent succession &amp; long-term LPs
                </div>
                <div>
                  <strong className="text-[#111E2E]">Core output:</strong> Multi-decade ownership,
                  legacy preservation &amp; compounding
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E5DFD2] text-xs font-bold text-[#2A3B4C] group-hover:text-[#9E6330] transition-colors">
              <span>Discuss Capital Partnership</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="button"
            tabIndex={0}
            onClick={() => onNavigateView('cfo')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigateView('cfo');
              }
            }}
            className="group text-left p-6 bg-gradient-to-br from-[#103831] to-[#1B4D45] text-[#FAF8F4] border border-[#1B4D45] hover:border-[#D6B084] hover:shadow-md transition-shadow duration-150 rounded-sm flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D45]"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
                  <LineChart className="w-4 h-4 text-[#D6B084]" />
                  <span>02 · Financial Intelligence</span>
                </span>
                <a
                  href="https://www.perduracfo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#D6B084] hover:text-white transition-colors"
                >
                  <span>perduracfo.com</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <h4 className="font-editorial text-2xl font-bold text-white mb-2">
                Perdura CFO Services
              </h4>
              <p className="text-sm text-[#D7ECE6] leading-relaxed mb-4">
                Real-time P&amp;L dashboards, 1-click ERP &amp; bank sync, scenario modeling, and
                fractional CFO guidance that builds AI-ready financial data.
              </p>

              <div className="space-y-1.5 text-xs text-[#C8E4DD] border-t border-white/15 pt-3 mb-5">
                <div>
                  <strong className="text-white">Who it serves:</strong> Growing businesses &amp;
                  portfolio finance teams
                </div>
                <div>
                  <strong className="text-white">Core output:</strong> Live unit economics, cash
                  runway &amp; AI Copilot alerts
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E2BD82] group-hover:text-white transition-colors">
                <span>Explore Overview</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <a
                href="https://www.perduracfo.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#103831] bg-[#D6B084] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Detailed Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="button"
            tabIndex={0}
            onClick={() => onNavigateView('ai')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigateView('ai');
              }
            }}
            className="group text-left p-6 bg-gradient-to-br from-[#192736] to-[#255387] text-[#FAF8F4] border border-[#255387] hover:border-[#D6B084] hover:shadow-md transition-shadow duration-150 rounded-sm flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#255387]"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BFDBFE]">
                  <Cpu className="w-4 h-4 text-[#D6B084]" />
                  <span>03 · Governed AI Pilots</span>
                </span>
                <a
                  href="https://app.perduracapital.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#D6B084] hover:text-white transition-colors"
                >
                  <span>app.perduracapital.ai</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <h4 className="font-editorial text-2xl font-bold text-white mb-2">
                Perdura AI Advisory
              </h4>
              <p className="text-sm text-[#DCE8F7] leading-relaxed mb-4">
                Vendor-neutral readiness assessments, ROI roadmaps, and bounded 30–90 day AI
                workflow deployments with enterprise governance built in.
              </p>

              <div className="space-y-1.5 text-xs text-[#C6DAF2] border-t border-white/15 pt-3 mb-5">
                <div>
                  <strong className="text-white">Who it serves:</strong> $20M–$500M mid-market
                  finance &amp; ops leaders
                </div>
                <div>
                  <strong className="text-white">Core output:</strong> 40–60% cycle-time reduction
                  &amp; auditable ROI
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E2BD82] group-hover:text-white transition-colors">
                <span>Explore Overview</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <a
                href="https://app.perduracapital.ai/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#192736] bg-[#D6B084] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Detailed Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
