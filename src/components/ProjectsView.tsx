import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import {
  AI_PORTFOLIO_CATEGORIES,
  AI_PRICING_MODELS,
  type ActiveView,
  type InquiryTrack,
  type PortfolioCategoryId,
} from '../data/perduraData';
import { PLATFORM_CATALOG, PLATFORM_FAQ } from '../data/platforms';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface ProjectsViewProps {
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

const FLAGSHIP_DOMAINS = [
  {
    index: '01',
    category: 'finance-cfo' as PortfolioCategoryId,
    kicker: 'CFO & Executive Intelligence',
    title: 'Real-Time Command Centers, Tax Automation & Valuation',
    gradient: 'from-[#0F312B] via-[#15423A] to-[#1B4D45]',
    accentText: 'text-[#A7F3D0]',
    borderAccent: 'border-[#2B6B5F]',
    summary:
      'Built from 20+ years of CFO discipline—unifying live general ledger sync, multi-entity P&L variance tracking, automated tax & credit-card spend ledgers, and dynamic business valuation workbenches.',
    examples: [
      'PerduraCEO & PerduraCFO Live SaaS Dashboards',
      'Tax Document & Bookkeeping Intelligence Portals',
      'Credit Card & Spend Anomaly Analytics',
      'Enterprise Valuation & Scenario Stress-Testing',
    ],
    targetView: 'cfo' as ActiveView,
    targetLabel: 'Open CFO Services View',
  },
  {
    index: '02',
    category: 'pe-underwriting' as PortfolioCategoryId,
    kicker: 'Private Equity, Lending & Deals',
    title: 'M&A Deal Workbenches & Automated Credit Underwriting',
    gradient: 'from-[#132236] via-[#1C385C] to-[#255387]',
    accentText: 'text-[#BFDBFE]',
    borderAccent: 'border-[#386BA3]',
    summary:
      'Institutional deal infrastructure replacing costly per-seat CRMs and slow manual underwriting—accelerating acquisition diligence, loan & cash-advance scoring, family office deal flow, and government contract discovery.',
    examples: [
      'PE Intelligence & M&A Deal Workbenches',
      'Automated Loan, MCA & Cash-Advance Underwriting',
      'Private Family Office Lead & Asset Portals',
      'Government Contracts Discovery & Bid Analysis',
    ],
    targetView: 'ai' as ActiveView,
    targetLabel: 'Explore AI Advisory ROI',
  },
  {
    index: '03',
    category: 'real-estate' as PortfolioCategoryId,
    kicker: 'Real Estate, Hospitality & Visual Portals',
    title: 'Asset Scanners, VIP Guest Portals & Digital Showrooms',
    gradient: 'from-[#332217] via-[#4D3220] to-[#7A4B26]',
    accentText: 'text-[#F3DEC0]',
    borderAccent: 'border-[#9E6330]',
    summary:
      'Off-market distressed real estate and sale-leaseback scanners paired with multi-property management, hotel VIP enhancement portals, architectural plan renderers, and virtual showroom walkthroughs.',
    examples: [
      'REIT, Sale-Leaseback & Distressed Property Scanners',
      'Multi-Property Management & Nursing Facility Analytics',
      'Hotel-Based Integrations & VIP Travel ERPs',
      'Interactive Showroom Walkthroughs & Plan Renderers',
    ],
    targetView: undefined,
    targetLabel: 'Discuss Asset Portal Build',
  },
  {
    index: '04',
    category: 'operations-erp' as PortfolioCategoryId,
    kicker: 'Vertical ERPs, Logistics & SEO/AEO Growth',
    title: 'Tailored Industry ERPs, Freight Consoles & AEO Video Engines',
    gradient: 'from-[#19232E] via-[#223140] to-[#2A3B4C]',
    accentText: 'text-[#D6B084]',
    borderAccent: 'border-[#475C72]',
    summary:
      'Custom-engineered vertical ERPs across printing, cold-room quoting, freight, fleet leasing, aircraft rentals, and consumer commerce—plus websites, technical SEO, and video systems built to win AI Answer Engines.',
    examples: [
      'Printing, Cold-Room Quoting & Aviation Rental ERPs',
      'Freight Dispatch & Vehicle Fleet Leasing Consoles',
      'Consumer Commerce Platforms & Wholesale Price Engines',
      'Web Builds, Technical SEO & AEO Video Accelerators',
    ],
    targetView: undefined,
    targetLabel: 'Discuss Custom ERP or Growth',
  },
];

const CATEGORY_ACCENT: Record<PortfolioCategoryId, string> = {
  all: '',
  'finance-cfo': 'border-[#1B4D45] text-[#1B4D45]',
  'pe-underwriting': 'border-[#255387] text-[#255387]',
  'real-estate': 'border-[#9E6330] text-[#9E6330]',
  'operations-erp': 'border-[#2A3B4C] text-[#2A3B4C]',
  'growth-seo': 'border-[#5B21B6] text-[#5B21B6]',
};

export function ProjectsView({ onNavigateView, onStartInquiry }: ProjectsViewProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBuilds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PLATFORM_CATALOG.filter(
      (item) =>
        (activeCategory === 'all' || item.category === activeCategory) &&
        (!query || `${item.title} ${item.type} ${item.summary}`.toLowerCase().includes(query))
    );
  }, [activeCategory, searchQuery]);

  const jumpToCatalog = (category: PortfolioCategoryId) => {
    setActiveCategory(category);
    onNavigateView('projects', 'projects-catalog');
  };

  return (
    <div>
      {/* Rich Layered Sapphire-Gold Institutional Hero */}
      <section className="bg-gradient-to-br from-[#0D1724] via-[#172A42] to-[#1E4572] text-[#FAF8F4] border-b border-[#2E5B8F]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#C6DAF2] hover:text-white transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Perdura Capital</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
          >
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D6B084] mb-4">
                Perdura Platforms · Built, Run &amp; Licensed
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.04] tracking-tight text-white mb-5">
                75+ Platforms Built to Help Owners Run Their Businesses.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#DCE8F7] max-w-2xl">
                We build platforms for our own companies and for clients across finance, private
                equity, real estate, logistics, and digital growth. Hire us to build one for your
                business, or ask about access to one of ours. Client specifics stay strictly
                confidential.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() =>
                  onStartInquiry(
                    'ai-advisory',
                    'Interested in discussing a custom portal, vertical ERP, or Flat Monthly AI partnership.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#111E2E] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss a Build or Retainer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalog('all')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#111E2E] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse Platforms by Category</span>
                <ArrowRight className="w-4 h-4 text-[#255387]" />
              </button>
            </div>
          </motion.div>

          {/* 4-Column Proof Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 mt-12 border-t border-white/15">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#D6B084] tabular-nums">
                75+
              </div>
              <div className="text-sm font-semibold text-white mt-1">Production Builds</div>
              <div className="text-xs text-[#C6DAF2] mt-1 leading-relaxed">
                Custom portals, ERPs, financial dashboards, and AI automation systems.
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#6EE7B7] tabular-nums">
                5 Core
              </div>
              <div className="text-sm font-semibold text-white mt-1">Industry Verticals</div>
              <div className="text-xs text-[#C6DAF2] mt-1 leading-relaxed">
                CFO finance, PE/lending, real estate, trade/logistics, and SEO/AEO growth.
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#93C5FD] tabular-nums">
                $0 / Seat
              </div>
              <div className="text-sm font-semibold text-white mt-1">Owned Client IP</div>
              <div className="text-xs text-[#C6DAF2] mt-1 leading-relaxed">
                Eliminate compounding per-user SaaS licenses and agency retainers.
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                Flat Fee
              </div>
              <div className="text-sm font-semibold text-white mt-1">Or Project-Specific</div>
              <div className="text-xs text-[#C6DAF2] mt-1 leading-relaxed">
                One predictable monthly partnership or scoped project build—contact to discuss.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01: Flagship Architecture Showcase (4 Color-Rich Domain Panels) */}
      <section className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-3xl mb-12">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
              01 · Architecture Showcase by Discipline
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight">
              Purpose-built platforms replacing fragmented software across every department.
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed mt-3">
              Select any discipline below to filter the live platform catalog or jump directly into
              its dedicated practice view.
            </p>
          </SectionHeadingReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FLAGSHIP_DOMAINS.map((domain) => (
              <motion.div
                key={domain.index}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-gradient-to-br ${domain.gradient} text-[#FAF8F4] border ${domain.borderAccent} rounded-sm p-7 sm:p-8 flex flex-col justify-between shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-4">
                    <span className={`font-bold uppercase tracking-widest ${domain.accentText}`}>
                      {domain.kicker}
                    </span>
                    <span className="font-mono font-bold text-[#D6B084] tabular-nums">
                      {domain.index}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed mb-6">{domain.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 mb-6 border-t border-white/15">
                    {domain.examples.map((ex, i) => (
                      <div
                        key={ex}
                        className="p-3 bg-white/10 border border-white/10 rounded-sm text-xs text-white leading-snug"
                      >
                        <span className="font-mono text-[#D6B084] mr-1.5">0{i + 1}</span>
                        <span>{ex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => jumpToCatalog(domain.category)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#D6B084] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Filter This Vertical Below</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {domain.targetView ? (
                    <button
                      type="button"
                      onClick={() => onNavigateView(domain.targetView!)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#111E2E] bg-white hover:bg-[#F4F1EA] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{domain.targetLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onStartInquiry(
                          'ai-advisory',
                          `Interested in ${domain.kicker}: ${domain.title}.`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#111E2E] bg-white hover:bg-[#F4F1EA] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{domain.targetLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 02: Searchable & Filterable Platform Directory */}
      <section id="projects-catalog" className="border-b border-[#D8D1C5] bg-white scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#255387] mb-3">
                02 · Platforms by Category
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight">
                What we have built, category by category.
              </h2>
            </SectionHeadingReveal>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#526071] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CFO, ERP, lending, real estate..."
                aria-label="Search platforms"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF8F4] border border-[#D8D1C5] focus:border-[#255387] focus:outline-none rounded-sm text-[#111E2E]"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F1EA] border border-[#D8D1C5] rounded-sm mb-8"
          >
            {AI_PORTFOLIO_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#192736] text-white'
                      : 'text-[#3D4858] hover:text-[#111E2E] hover:bg-white/70'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {filteredBuilds.length === 0 ? (
            <div className="p-10 text-center bg-[#FAF8F4] border border-[#D8D1C5] rounded-sm">
              <p className="text-sm font-semibold text-[#111E2E] mb-2">
                No matching platforms for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="text-xs font-bold text-[#255387] underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {AI_PORTFOLIO_CATEGORIES.filter((cat) =>
                filteredBuilds.some((p) => p.category === cat.id)
              ).map((cat) => (
                <div key={cat.id}>
                  <h3
                    className={`font-editorial text-2xl font-bold pb-3 mb-6 border-b-2 ${CATEGORY_ACCENT[cat.id]}`}
                  >
                    {cat.label}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredBuilds
                      .filter((p) => p.category === cat.id)
                      .map((p) => (
                        <article
                          key={p.title}
                          className={`p-6 border rounded-sm flex flex-col justify-between ${
                            p.perdura
                              ? 'bg-[#192736] border-[#192736] text-[#FAF8F4]'
                              : 'bg-[#FAF8F4] border-[#D8D1C5]'
                          }`}
                        >
                          <div>
                            <div
                              className={`flex items-center justify-between gap-2 text-[11px] font-mono mb-3 ${
                                p.perdura ? 'text-[#D6B084]' : 'text-[#526071]'
                              }`}
                            >
                              <span>{p.type}</span>
                              {p.perdura && (
                                <span className="font-sans font-bold uppercase tracking-widest">
                                  Perdura Platform
                                </span>
                              )}
                            </div>
                            <h4
                              className={`font-editorial text-xl font-bold leading-snug mb-2 ${
                                p.perdura ? 'text-white' : 'text-[#111E2E]'
                              }`}
                            >
                              {p.title}
                            </h4>
                            <p
                              className={`text-sm leading-relaxed mb-5 ${
                                p.perdura ? 'text-[#DCE8F7]' : 'text-[#4A5568]'
                              }`}
                            >
                              {p.summary}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onStartInquiry(
                                p.category === 'finance-cfo' ? 'cfo-services' : 'ai-advisory',
                                p.perdura
                                  ? `Interested in access to ${p.title}.`
                                  : `Interested in a platform like: ${p.title} (${p.type}).`
                              )
                            }
                            className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer self-start ${
                              p.perdura
                                ? 'text-[#D6B084] hover:text-white'
                                : 'text-[#192736] hover:text-[#9E6330]'
                            }`}
                          >
                            <span>{p.perdura ? 'Request Access' : 'Build One Like This'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </article>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 p-7 bg-[#F4F1EA] border border-[#D8D1C5] border-l-4 border-l-[#9E6330] rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="max-w-2xl">
              <h3 className="font-editorial text-2xl font-bold text-[#111E2E] mb-1.5">
                Two ways to work with us.
              </h3>
              <p className="text-sm text-[#4A5568] leading-relaxed">
                We can build a platform around the way your business runs, or you can ask about
                access to one we already operate. Client builds are shown without names, and we
                never share a client&rsquo;s system or data.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onStartInquiry('ai-advisory', 'Interested in having a platform built for my business.')
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#255387] hover:bg-[#192736] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Build One for My Business</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onStartInquiry('ai-advisory', 'Interested in access to an existing Perdura platform.')
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#111E2E] bg-white border border-[#9E6330] hover:bg-[#FAF8F4] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <span>Request Platform Access</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-editorial text-3xl font-bold text-[#111E2E] mb-6">
              Common questions about our platforms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {PLATFORM_FAQ.map((f) => (
                <div key={f.q}>
                  <h3 className="text-base font-bold text-[#111E2E] mb-1.5">{f.q}</h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03: Pricing Philosophy & Live Platform Links */}
      <section className="border-b border-[#D8D1C5] bg-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {AI_PRICING_MODELS.map((model, idx) => (
              <div
                key={model.id}
                className={`p-7 rounded-sm border flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-[#102E29] text-[#FAF8F4] border-[#102E29] border-t-4 border-t-[#D6B084]'
                    : 'bg-white text-[#111E2E] border-[#D8D1C5] border-t-4 border-t-[#255387]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        idx === 0 ? 'text-[#D6B084]' : 'text-[#255387]'
                      }`}
                    >
                      {model.badge}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        idx === 0 ? 'text-[#6EE7B7]' : 'text-[#1B4D45]'
                      }`}
                    >
                      {model.pricingLabel}
                    </span>
                  </div>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl font-bold mb-2 ${
                      idx === 0 ? 'text-white' : 'text-[#111E2E]'
                    }`}
                  >
                    {model.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      idx === 0 ? 'text-[#D7ECE6]' : 'text-[#4A5568]'
                    }`}
                  >
                    {model.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-current/15">
                  <button
                    type="button"
                    onClick={() =>
                      onStartInquiry(
                        'ai-advisory',
                        `Interested in ${model.name} (${model.pricingLabel}).`
                      )
                    }
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      idx === 0
                        ? 'bg-[#D6B084] text-[#102E29] hover:bg-[#E5C69F]'
                        : 'bg-[#2A3B4C] text-white hover:bg-[#255387]'
                    }`}
                  >
                    <span>{model.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {idx === 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigateView('ai')}
                      className="text-xs font-semibold text-[#D6B084] hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      Calculate Self-Funding ROI on AI Advisory
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-7 bg-gradient-to-br from-[#192736] to-[#255387] text-[#FAF8F4] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#D6B084] mb-2">
                Live Flagship Platforms
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-2">
                Explore our dedicated CFO and AI Advisory portals directly.
              </h3>
              <p className="text-sm text-[#DCE8F7] leading-relaxed">
                Launch Perdura CFO or the Perdura AI Advisory Client Intake Portal to experience
                our live production software firsthand.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://www.perduracfo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#102E29] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Visit perduracfo.com</span>
                <ArrowUpRight className="w-4 h-4 text-[#1B4D45]" />
              </a>
              <a
                href="https://app.perduracapital.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#111E2E] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Open AI Intake Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
