import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText, Landmark } from 'lucide-react';
import {
  ACQUISITION_CRITERIA,
  BRAND_ENTITIES,
  CAPITAL_FOCUS_AREAS,
  CORE_PHILOSOPHY_PILLARS,
  FOUNDER_ALIGNMENT_POINTS,
  LEADERSHIP_TEAM,
  type ActiveView,
  type InquiryTrack,
} from '../data/perduraData';
import { CompoundingHorizonChart } from './DataVisualizations';
import { EcosystemVisualArchitecture } from './EcosystemVisualArchitecture';
import { EditorialImage } from './EditorialImage';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface CapitalOverviewProps {
  onNavigateView: (view: ActiveView) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
  onOpenBrief: () => void;
}

const PILLAR_PALETTE = [
  {
    hex: '#2A3B4C',
    topBorder: 'border-t-[#2A3B4C]',
    activeBg: 'bg-[#2A3B4C] text-[#FAF8F4] border-[#2A3B4C]',
    accentText: 'text-[#2A3B4C]',
    softBadge: 'bg-[#E9EEF3] text-[#2A3B4C]',
  },
  {
    hex: '#9E6330',
    topBorder: 'border-t-[#9E6330]',
    activeBg: 'bg-[#9E6330] text-[#FAF8F4] border-[#9E6330]',
    accentText: 'text-[#9E6330]',
    softBadge: 'bg-[#F5ECE1] text-[#854F21]',
  },
  {
    hex: '#1B4D45',
    topBorder: 'border-t-[#1B4D45]',
    activeBg: 'bg-[#1B4D45] text-[#FAF8F4] border-[#1B4D45]',
    accentText: 'text-[#1B4D45]',
    softBadge: 'bg-[#E6F2EF] text-[#1B4D45]',
  },
  {
    hex: '#255387',
    topBorder: 'border-t-[#255387]',
    activeBg: 'bg-[#255387] text-[#FAF8F4] border-[#255387]',
    accentText: 'text-[#255387]',
    softBadge: 'bg-[#E8F0FA] text-[#255387]',
  },
];

const ENTITY_STYLES: Record<string, { card: string; topBar: string; index: string; role: string }> = {
  '01': {
    card: 'bg-white text-[#111E2E] border-[#D8D1C5]',
    topBar: 'border-t-4 border-t-[#2A3B4C]',
    index: 'text-[#2A3B4C]',
    role: 'text-[#6B5B45]',
  },
  '02': {
    card: 'bg-white text-[#111E2E] border-[#D8D1C5]',
    topBar: 'border-t-4 border-t-[#9E6330]',
    index: 'text-[#9E6330]',
    role: 'text-[#526071]',
  },
  '03': {
    card: 'bg-[#F0F6F4] text-[#111E2E] border-[#CBE0DA]',
    topBar: 'border-t-4 border-t-[#1B4D45]',
    index: 'text-[#1B4D45]',
    role: 'text-[#1B4D45]',
  },
  '04': {
    card: 'bg-[#EFF4FA] text-[#111E2E] border-[#CBD9EB]',
    topBar: 'border-t-4 border-t-[#255387]',
    index: 'text-[#255387]',
    role: 'text-[#255387]',
  },
  '05': {
    card: 'bg-gradient-to-br from-[#192736] to-[#255387] text-[#FAF8F4] border-[#255387] hover:border-[#D6B084]',
    topBar: '',
    index: 'text-[#E2BD82]',
    role: 'text-[#C6DAF2]',
  },
  '06': {
    card: 'bg-gradient-to-br from-[#103831] to-[#1B4D45] text-[#FAF8F4] border-[#1B4D45] hover:border-[#D6B084]',
    topBar: '',
    index: 'text-[#E2BD82]',
    role: 'text-[#BFE2DA]',
  },
};

const TEAM_CREST_COLORS = [
  'bg-[#2A3B4C] text-[#EFECE6]',
  'bg-[#1B4D45] text-[#EFECE6]',
  'bg-[#255387] text-[#EFECE6]',
  'bg-[#9E6330] text-[#FAF8F4]',
];

export function CapitalOverview({
  onNavigateView,
  onStartInquiry,
  onOpenBrief,
}: CapitalOverviewProps) {
  const [selectedPillarIdx, setSelectedPillarIdx] = useState(0);
  const [mandateTab, setMandateTab] = useState<'criteria' | 'founders'>('criteria');

  const activePillar = CORE_PHILOSOPHY_PILLARS[selectedPillarIdx];
  const activeStyle = PILLAR_PALETTE[selectedPillarIdx];
  const mandateItems =
    mandateTab === 'criteria' ? ACQUISITION_CRITERIA : FOUNDER_ALIGNMENT_POINTS;

  return (
    <div>
      {/* Institutional Hero + Prominent Four-Pillar Showcase */}
      <section className="border-b border-[#D8D1C5] bg-gradient-to-b from-[#F4F1EA] via-[#F8F6F1] to-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#D8D1C5]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3.5">
                Perdura Group · Permanent Capital &amp; Advisory
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.04] tracking-tight text-[#111E2E] mb-5">
                Lasting Value — Businesses Built to Endure.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#2D3B4E] max-w-2xl mb-4">
                From the Latin{' '}
                <em className="font-editorial italic text-xl text-[#1B4D45] font-bold">
                  perdurare
                </em>
                , meaning &ldquo;to endure&rdquo; or &ldquo;to last,&rdquo; Perdura Capital partners
                with exceptional owners to acquire, strengthen, and hold essential mid-market
                businesses across decades—never for quick exits.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#4A5568] max-w-xl mb-7">
                We combine permanent equity with{' '}
                <button
                  type="button"
                  onClick={() => onNavigateView('cfo')}
                  className="text-[#1B4D45] font-bold underline decoration-[#1B4D45]/40 underline-offset-4 hover:decoration-[#1B4D45] cursor-pointer"
                >
                  Perdura CFO
                </button>{' '}
                financial intelligence and{' '}
                <button
                  type="button"
                  onClick={() => onNavigateView('ai')}
                  className="text-[#255387] font-bold underline decoration-[#255387]/40 underline-offset-4 hover:decoration-[#255387] cursor-pointer"
                >
                  Perdura AI Advisory
                </button>{' '}
                to build enduring enterprise wealth.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onStartInquiry('founder-succession')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
                >
                  <span>Initiate a Confidential Conversation</span>
                  <ArrowRight className="w-4 h-4 text-[#E2BD82]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111E2E] bg-white border border-[#C9BFA9] hover:border-[#9E6330] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#9E6330]" />
                  <span>Institutional Overview Brief</span>
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#D8D1C5]">
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#526071] mb-2.5">
                  Dedicated Practice Sites
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                  <a
                    href="https://www.perduracfo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[#C8DFD9] border-l-4 border-l-[#1B4D45] hover:border-[#1B4D45] rounded-sm transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#1B4D45]">Perdura CFO</div>
                      <div className="font-mono text-[11px] text-[#4A5568]">perduracfo.com</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#1B4D45] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="https://app.perduracapital.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[#CBD9EB] border-l-4 border-l-[#255387] hover:border-[#255387] rounded-sm transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#255387]">Perdura AI Advisory</div>
                      <div className="font-mono text-[11px] text-[#4A5568]">app.perduracapital.ai</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#255387] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#D8D1C5] border-t-4 border-t-[#9E6330] rounded-sm p-4">
                <EditorialImage
                  src="/src/assets/images/hero_architecture_monolith_1796239487732.jpg"
                  alt="Monumental limestone and brushed bronze institutional headquarters facade"
                  aspectClass="h-52 sm:h-60"
                  fallbackIcon={<Landmark className="w-8 h-8 text-[#D6B084]" />}
                />
                <div className="pt-3.5 flex items-center justify-between gap-3 text-xs">
                  <span className="font-editorial italic text-sm text-[#4A5568]">
                    Disciplined stewardship across multi-decade horizons.
                  </span>
                  <span className="font-mono font-semibold text-[#2A3B4C] shrink-0">
                    EST. PERDURA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CENTERPIECE: Full-Width, Un-Truncated Four Core Stewardship Pillars */}
          <div className="pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-1.5">
                  Our Core Philosophy
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
                  The Four Pillars of Perdura Stewardship
                </h2>
              </div>
              <span className="text-xs font-medium text-[#526071]">
                Select any pillar to inspect operational mandate
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {CORE_PHILOSOPHY_PILLARS.map((pillar, idx) => {
                const isSelected = idx === selectedPillarIdx;
                const pStyle = PILLAR_PALETTE[idx];

                return (
                  <motion.button
                    key={pillar.index}
                    type="button"
                    whileHover={{ y: -3, scale: 1.01 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setSelectedPillarIdx(idx)}
                    className={`text-left p-5 rounded-sm border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? `${pStyle.activeBg} shadow-sm`
                        : `bg-white text-[#111E2E] border-[#D8D1C5] border-t-4 ${pStyle.topBorder} hover:border-[#2A3B4C]`
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isSelected ? 'text-[#E2BD82]' : pStyle.accentText
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            isSelected ? 'text-white/80' : 'text-[#526071]'
                          }`}
                        >
                          {isSelected ? 'Active Pillar' : 'Select'}
                        </span>
                      </div>
                      <h3
                        className={`font-editorial text-2xl font-bold leading-snug mb-1.5 ${
                          isSelected ? 'text-white' : 'text-[#111E2E]'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`text-xs font-medium ${
                          isSelected ? 'text-white/85' : 'text-[#526071]'
                        }`}
                      >
                        {pillar.subtitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="bg-white border border-[#D8D1C5] rounded-sm p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-3 flex justify-center">
                <svg
                  viewBox="0 0 220 160"
                  className="w-48 h-auto"
                  role="img"
                  aria-label="Interactive Perdura four-pillar compass"
                >
                  <circle cx="110" cy="80" r="60" fill="#F4F1EA" stroke="#D8D1C5" strokeWidth="1.25" />
                  <circle
                    cx="110"
                    cy="80"
                    r="36"
                    fill="none"
                    stroke="#C49B6C"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <line x1="110" y1="12" x2="110" y2="148" stroke="#CBD5E1" strokeWidth="1" />
                  <line x1="42" y1="80" x2="178" y2="80" stroke="#CBD5E1" strokeWidth="1" />
                  <circle cx="110" cy="80" r="13" fill={activeStyle.hex} />
                  <circle cx="110" cy="80" r="4" fill="#E2BD82" />
                  {[
                    { cx: 110, cy: 20, idx: 0, color: '#2A3B4C' },
                    { cx: 170, cy: 80, idx: 1, color: '#9E6330' },
                    { cx: 110, cy: 140, idx: 2, color: '#1B4D45' },
                    { cx: 50, cy: 80, idx: 3, color: '#255387' },
                  ].map((node) => {
                    const active = selectedPillarIdx === node.idx;
                    return (
                      <circle
                        key={node.idx}
                        cx={node.cx}
                        cy={node.cy}
                        r={active ? 9 : 6}
                        fill={active ? node.color : '#FFFFFF'}
                        stroke={node.color}
                        strokeWidth="2"
                        onClick={() => setSelectedPillarIdx(node.idx)}
                        className="cursor-pointer"
                      />
                    );
                  })}
                </svg>
              </div>
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-sm ${activeStyle.softBadge}`}>
                    Pillar {activePillar.index}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#526071]">
                    {activePillar.subtitle}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111E2E] mb-2">
                  {activePillar.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#3D4858] max-w-3xl">
                  {activePillar.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Core Capital Focus Areas (4-Column Circular Showcase) */}
      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-2xl mb-12">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
              01 · Core Capital Focus Areas
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight">
              Four disciplines driving permanent capital deployment.
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed mt-3">
              Across direct operating equity, real assets, structured lending, and executive
              advisory, we deploy capital and operational resources where fundamentals endure.
            </p>
          </SectionHeadingReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPITAL_FOCUS_AREAS.map((area) => {
              const handleAreaClick = () => {
                if (area.targetView) {
                  onNavigateView(area.targetView);
                } else {
                  onStartInquiry(
                    area.inquiryTrack,
                    `Inquiry regarding ${area.title}: ${area.subtitle}.`
                  );
                }
              };

              return (
                <motion.div
                  key={area.index}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  role="button"
                  tabIndex={0}
                  onClick={handleAreaClick}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleAreaClick();
                    }
                  }}
                  style={{ borderTopColor: area.accentColor }}
                  className="group bg-[#FAF8F4] border border-[#D8D1C5] border-t-4 hover:border-[#2A3B4C] hover:shadow-md rounded-sm p-6 flex flex-col justify-between cursor-pointer transition-shadow duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
                >
                  <div>
                    {/* Circular Framed Editorial Image (Clean, Compact, Inspired by Reference) */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-20 h-20 rounded-full overflow-hidden border-2 shrink-0 bg-[#2A3B4C]"
                        style={{ borderColor: area.accentColor }}
                      >
                        <img
                          src={area.image}
                          alt={area.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: area.accentColor }}
                      >
                        {area.index}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl font-bold text-[#111E2E] mb-1">
                      {area.title}
                    </h3>
                    <p
                      className="text-xs font-semibold mb-3"
                      style={{ color: area.accentColor }}
                    >
                      {area.subtitle}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4A5568] mb-5">{area.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E5DFD2] space-y-2.5">
                    <ul className="space-y-1 text-xs text-[#3D4858]">
                      {area.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: area.accentColor }}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="flex items-center justify-between pt-2 text-xs font-bold"
                      style={{ color: area.accentColor }}
                    >
                      <span>{area.targetView ? 'Explore Advisory & CFO' : 'Discuss Mandate'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 02: Investment Mandate + Compounding Data Visualization */}
      <section className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#D8D1C5]">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
                02 · Investment Mandate &amp; Compounding Thesis
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight">
                Structured for permanence, built around owners.
              </h2>
              <p className="text-base text-[#4A5568] leading-relaxed mt-3">
                We deliberately avoid financial engineering, hype, and short-term flips—focusing on
                businesses with enduring fundamentals and uninterrupted multi-decade compounding.
              </p>
            </SectionHeadingReveal>

            <div
              role="tablist"
              aria-label="Investment mandate perspective"
              className="inline-flex items-center p-1 bg-white border border-[#D8D1C5] rounded-sm shrink-0 self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mandateTab === 'criteria'}
                onClick={() => setMandateTab('criteria')}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  mandateTab === 'criteria'
                    ? 'bg-[#2A3B4C] text-[#FAF8F4]'
                    : 'text-[#4A5568] hover:text-[#111E2E]'
                }`}
              >
                What We Look For
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mandateTab === 'founders'}
                onClick={() => setMandateTab('founders')}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  mandateTab === 'founders'
                    ? 'bg-[#1B4D45] text-[#FAF8F4]'
                    : 'text-[#4A5568] hover:text-[#1B4D45]'
                }`}
              >
                Why Founders Choose Perdura
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-start">
            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {mandateItems.map((item, idx) => {
                const accentClass =
                  mandateTab === 'criteria'
                    ? idx % 2 === 0
                      ? 'border-t-[#2A3B4C] text-[#2A3B4C]'
                      : 'border-t-[#255387] text-[#255387]'
                    : idx % 2 === 0
                    ? 'border-t-[#1B4D45] text-[#1B4D45]'
                    : 'border-t-[#9E6330] text-[#9E6330]';

                return (
                  <div
                    key={item.index}
                    className={`p-5 bg-white border border-[#D8D1C5] border-t-4 rounded-sm ${accentClass.split(' ')[0]}`}
                  >
                    <div className="flex gap-3.5">
                      <span
                        className={`font-mono text-sm font-bold tabular-nums pt-0.5 shrink-0 ${accentClass.split(' ')[1]}`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#111E2E] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4A5568]">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <CompoundingHorizonChart />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Offerings Visual Architecture & Brand Entities */}
      <section id="portfolio" className="border-b border-[#D8D1C5] bg-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
                03 · Offerings &amp; Brand Architecture
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight">
                Clear offerings unified by permanent stewardship.
              </h2>
              <p className="text-base text-[#4A5568] leading-relaxed mt-3">
                Explore how our permanent capital acquisitions, Perdura CFO financial platform, and
                Perdura AI Advisory practice operate both independently and across our holding
                portfolio.
              </p>
            </SectionHeadingReveal>

            <div className="shrink-0 hidden sm:block">
              <img
                src="/assets/aistudio/perdura_full_twotone_on_cloud_white_transparent_cfaae03b.png"
                alt="Perdura Capital brand lockup"
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <EcosystemVisualArchitecture
            onNavigateView={(view) => onNavigateView(view)}
            onStartInquiry={onStartInquiry}
          />

          {/* 6 Specialized Entities Grid with Subtle Lift & Scale Hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRAND_ENTITIES.map((entity) => {
              const isInteractivePlatform = Boolean(entity.targetView);
              const style = ENTITY_STYLES[entity.index] ?? ENTITY_STYLES['01'];

              return (
                <motion.div
                  key={entity.index}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  role={isInteractivePlatform ? 'button' : undefined}
                  tabIndex={isInteractivePlatform ? 0 : undefined}
                  onClick={
                    isInteractivePlatform
                      ? () => onNavigateView(entity.targetView!)
                      : undefined
                  }
                  onKeyDown={
                    isInteractivePlatform
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onNavigateView(entity.targetView!);
                          }
                        }
                      : undefined
                  }
                  className={`flex flex-col justify-between p-7 rounded-sm border transition-shadow duration-150 hover:shadow-md ${
                    style.card
                  } ${style.topBar} ${
                    isInteractivePlatform
                      ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-5">
                      <span className={`font-mono font-bold tabular-nums ${style.index}`}>
                        {entity.index}
                      </span>
                      <span className={`font-semibold tracking-wide ${style.role}`}>
                        {entity.role}
                      </span>
                    </div>

                    <h3
                      className={`font-editorial text-2xl font-bold mb-3 ${
                        isInteractivePlatform ? 'text-white' : 'text-[#111E2E]'
                      }`}
                    >
                      {entity.name}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isInteractivePlatform ? 'text-[#E2E8F0]' : 'text-[#4A5568]'
                      }`}
                    >
                      {entity.description}
                    </p>
                  </div>

                  {entity.targetView && (
                    <div className="pt-6 mt-6 border-t border-white/15 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#F3DEC0] whitespace-nowrap shrink-0">
                        <span>{entity.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>

                      {entity.externalUrl && (
                        <a
                          href={entity.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-white bg-white/10 border border-white/25 hover:bg-white hover:text-[#111E2E] transition-colors rounded-sm whitespace-nowrap shrink-0"
                        >
                          <span>
                            {entity.externalUrl.includes('perduracfo.com')
                              ? 'Visit perduracfo.com'
                              : 'Visit app.perduracapital.ai'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 04: Operational Advantage & Values */}
      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <SectionHeadingReveal>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#255387] mb-3">
                  04 · Our Advantage &amp; Values
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight mb-5">
                  Preserving what works. Improving what matters.
                </h2>
              </SectionHeadingReveal>
              <p className="text-base leading-relaxed text-[#4A5568] mb-6">
                We bring a measured combination of respect for tradition and disciplined
                modernization. While honoring the people and relationships that built each company,
                we introduce structured financial reporting, data analytics, and AI-enabled
                workflows where they genuinely improve efficiency.
              </p>

              <ul className="space-y-3 text-sm text-[#111E2E]">
                <li
                  onClick={() => onNavigateView('cfo')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigateView('cfo');
                    }
                  }}
                  className="flex items-center justify-between gap-3 p-4 bg-[#ECF4F2] border border-[#C8DFD9] hover:border-[#1B4D45] rounded-sm transition-colors cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#1B4D45]">01</span>
                    <span className="font-medium">
                      Modern financial systems and real-time KPI visibility via Perdura CFO
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1B4D45] shrink-0" />
                </li>
                <li
                  onClick={() => onNavigateView('ai')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigateView('ai');
                    }
                  }}
                  className="flex items-center justify-between gap-3 p-4 bg-[#EDF3FA] border border-[#CAD9EC] hover:border-[#255387] rounded-sm transition-colors cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#255387]">02</span>
                    <span className="font-medium">
                      Pragmatic, human-in-the-loop AI workflows via Perdura AI Advisory
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#255387] shrink-0" />
                </li>
                <li className="flex items-baseline gap-3 p-4 bg-[#F8F2EA] border border-[#E5D5BF] rounded-sm">
                  <span className="font-mono text-xs font-bold text-[#9E6330]">03</span>
                  <span className="font-medium">
                    Preservation of legacy culture, customer trust, and leadership continuity
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="p-7 bg-[#FAF8F4] border border-[#D8D1C5] border-t-4 border-t-[#1B4D45] rounded-sm">
                <h3 className="font-editorial text-2xl font-bold text-[#111E2E] mb-4">
                  Genuine Interest and True Care
                </h3>
                <div className="space-y-4 text-sm leading-relaxed text-[#4A5568]">
                  <div>
                    <strong className="font-bold text-[#1B4D45]">
                      Patient Capital &amp; Permanent Ownership:
                    </strong>{' '}
                    Dedicated to multi-decade compounding rather than artificial short-term exit
                    windows.
                  </div>
                  <div>
                    <strong className="font-bold text-[#255387]">
                      Owner-Aligned &amp; Disciplined:
                    </strong>{' '}
                    Meticulous operational execution with transparent governance and shared
                    long-term incentives.
                  </div>
                  <div>
                    <strong className="font-bold text-[#9E6330]">
                      Serious Wealth Building:
                    </strong>{' '}
                    Institutional rigor designed to protect principal and compound enduring
                    enterprise value.
                  </div>
                </div>
              </div>

              <blockquote className="p-8 bg-gradient-to-br from-[#233343] to-[#2A3B4C] text-[#FAF8F4] rounded-sm border border-[#384C60]">
                <div className="mb-4">
                  <img
                    src="/assets/aistudio/perdura_shaded_logo_option2_transparent_d6b3bf2d.png"
                    alt="Perdura champagne bronze mark"
                    className="h-8 w-auto object-contain opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="font-editorial italic text-2xl leading-snug text-white mb-4">
                  &ldquo;Working with this team felt like having family guide me through the process.
                  Their genuine care and expertise made all the difference.&rdquo;
                </p>
                <footer className="text-xs tracking-wide text-[#D6B084]">
                  Partner &amp; Founder Testimonial · Perdura Group Stewardship
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Leadership & Stewardship */}
      <section id="leadership" className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4D45] mb-3">
                05 · Leadership &amp; Governance
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight">
                Operators and stewards committed for the long term.
              </h2>
              <p className="text-base text-[#4A5568] leading-relaxed mt-3">
                We are builders rather than financial engineers—combining capital markets discipline
                with hands-on operational support and deep respect for the teams we join.
              </p>
            </SectionHeadingReveal>
            <button
              type="button"
              onClick={() => onStartInquiry('institutional-investor')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#111E2E] border-b-2 border-[#9E6330] pb-1 hover:text-[#255387] hover:border-[#255387] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Connect With Leadership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <article
                key={member.name}
                className="bg-white border border-[#D8D1C5] p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-sm flex items-center justify-center font-editorial text-lg font-bold mb-5 ${
                      TEAM_CREST_COLORS[idx % TEAM_CREST_COLORS.length]
                    }`}
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#111E2E]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#9E6330] mt-1">{member.role}</p>
                  <p className="text-xs text-[#526071] mt-1 pb-4 mb-4 border-b border-[#ECE7DC]">
                    {member.tenureOrFocus}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A5568]">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
