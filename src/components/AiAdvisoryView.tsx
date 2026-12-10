import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  AI_BARRIERS,
  AI_COMMITMENTS,
  AI_ENGAGEMENT_OPTIONS,
  AI_FUNCTIONAL_VALUE,
  AI_MODULAR_OFFERS,
  AI_OUTCOMES,
  AI_STAGES,
  type ActiveView,
  type InquiryTrack,
} from '../data/perduraData';
import { AiImpactComparisonChart } from './DataVisualizations';
import { AiPortfolioAndRoiSection } from './AiPortfolioAndRoiSection';
import { EditorialImage } from './EditorialImage';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface AiAdvisoryViewProps {
  onNavigateView: (view: ActiveView) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

export function AiAdvisoryView({ onNavigateView, onStartInquiry }: AiAdvisoryViewProps) {
  const [activeFunctionId, setActiveFunctionId] = useState(AI_FUNCTIONAL_VALUE[0].id);

  const selectedFunction =
    AI_FUNCTIONAL_VALUE.find((fn) => fn.id === activeFunctionId) ?? AI_FUNCTIONAL_VALUE[0];

  return (
    <div>
      {/* Rich Sapphire-Slate Institutional Hero */}
      <section className="bg-gradient-to-br from-[#192736] via-[#223954] to-[#255387] text-[#FAF8F4] border-b border-[#34659C]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigateView('capital')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#C6DAF2] hover:text-white transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Perdura Capital</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end"
          >
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D6B084] mb-4">
                Perdura AI Advisory · app.perduracapital.ai
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-tight text-white mb-5">
                Turning AI Interest Into Measurable Business Outcomes.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#DCE8F7] max-w-2xl">
                A disciplined, vendor-neutral advisory partner for mid-market finance, operations,
                and service leaders. We move past hype to identify high-ROI workflows, establish
                governance, and ship bounded pilots in 30 to 90 days.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() =>
                  onStartInquiry('ai-advisory', 'Requesting a 60-minute Executive AI Briefing.')
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#192736] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Executive Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://app.perduracapital.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#111E2E] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] shadow-md transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Open Client Intake Portal</span>
                <ArrowUpRight className="w-4 h-4 text-[#255387]" />
              </a>
            </div>
          </motion.div>

          {/* Prominent Hero Highlight: Proven Build Portfolio & Projects Showcase */}
          <div className="mt-8 p-4 sm:p-5 bg-white/10 border border-[#D6B084]/50 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D6B084] mb-1">
                Proven Build Portfolio · 75+ Production Portals &amp; AI Systems
              </p>
              <p className="text-sm text-[#EEF5FC]">
                Explore custom CFO command centers, PE underwriting workbenches, vertical ERPs, and
                SEO/AEO video growth engines already delivered—built to replace costly SaaS bloat.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#ai-portfolio"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#111E2E] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Jump to Section 05 Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigateView('projects')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white border border-white/40 hover:border-white hover:bg-white/10 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full Projects Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quantified Outcomes Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-8 border-t border-white/15">
            {AI_OUTCOMES.map((item, idx) => {
              const metricAccent =
                idx === 0
                  ? 'text-[#93C5FD]'
                  : idx === 1
                  ? 'text-[#6EE7B7]'
                  : idx === 2
                  ? 'text-[#D6B084]'
                  : 'text-white';
              return (
                <div key={item.label}>
                  <div className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums ${metricAccent}`}>
                    {item.metric}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1">{item.label}</div>
                  <div className="text-xs text-[#C6DAF2] mt-1 leading-relaxed">{item.context}</div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#A3C0E2] mt-6">
            Illustrative ranges based on published readiness frameworks. Actual outcomes depend on
            data quality, workflow scope, and governance maturity.
          </p>
        </div>
      </section>

      {/* 01: The Problem & Data Benchmark Chart */}
      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionHeadingReveal>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#255387] mb-3">
                  01 · The Problem &amp; Benchmark Impact
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight mb-4">
                  You know AI matters. The question is where to start.
                </h2>
              </SectionHeadingReveal>
              <p className="text-sm sm:text-base leading-relaxed text-[#4A5568] mb-8">
                Mid-market companies recognize AI can improve reporting, productivity, and decision
                support. The barrier is rarely enthusiasm—it is knowing which workflow to pilot first,
                whether data is ready, and how to deploy without weakening internal controls.
              </p>

              <div className="space-y-4">
                {AI_BARRIERS.map((barrier) => (
                  <div
                    key={barrier.index}
                    className="p-4 bg-[#FAF8F4] border border-[#D8D1C5] border-t-4 border-t-[#9E6330] rounded-sm"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#9E6330] tabular-nums">
                        {barrier.index}
                      </span>
                      <h3 className="text-sm font-bold text-[#111E2E]">{barrier.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A5568] mt-1.5 leading-relaxed">
                      {barrier.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <AiImpactComparisonChart />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AI_COMMITMENTS.map((item, idx) => (
                  <div
                    key={item.index}
                    className="p-5 bg-[#EFF4FA] border border-[#CBD9EB] rounded-sm"
                  >
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        idx % 2 === 0 ? 'text-[#255387]' : 'text-[#1B4D45]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <h4 className="text-base font-bold text-[#111E2E] mt-1 mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#3D4858]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02: Where AI Creates Value Fastest + Compact Executive Visual */}
      <section className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeadingReveal>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4D45] mb-3">
                02 · Functional Focus Areas
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
                Where AI creates measurable value fastest.
              </h2>
            </SectionHeadingReveal>

            <div
              role="tablist"
              aria-label="Functional AI focus areas"
              className="inline-flex flex-wrap gap-1 p-1 bg-[#EAE4D8] border border-[#D8D1C5] rounded-sm"
            >
              {AI_FUNCTIONAL_VALUE.map((fn) => (
                <button
                  key={fn.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFunctionId === fn.id}
                  onClick={() => setActiveFunctionId(fn.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFunctionId === fn.id
                      ? 'bg-[#255387] text-white'
                      : 'text-[#3D4858] hover:text-[#111E2E]'
                  }`}
                >
                  {fn.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#D8D1C5] border-t-4 border-t-[#255387] rounded-sm p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#255387] mb-2">
                {selectedFunction.name} Workflows
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111E2E] leading-snug">
                {selectedFunction.headline}
              </h3>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedFunction.workflows.map((wf, idx) => (
                <div
                  key={wf}
                  className="p-4 bg-[#EFF4FA] border border-[#CBD9EB] rounded-sm flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-[#255387] tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#111E2E] leading-snug">{wf}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Executive Boardroom Strip (Restrained Image Size) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-[#D8D1C5] rounded-sm p-5">
            <div className="lg:col-span-4">
              <EditorialImage
                src="/src/assets/images/executive_boardroom_advisory_1796239488517.jpg"
                alt="Executive leadership AI readiness briefing in walnut and bronze boardroom"
                aspectClass="h-40 sm:h-44"
              />
            </div>
            <div className="lg:col-span-8 space-y-2 px-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#9E6330]">
                Governance-First Execution
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111E2E]">
                Designed for finance, operations, and executive leadership.
              </h3>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                Every workflow includes human-in-the-loop approval checkpoints, audit logging, and
                strict data boundaries—ensuring AI enhances accountability rather than introducing
                shadow risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03: Modular Offers & Staged Delivery */}
      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-2xl mb-12">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
              03 · Engagement Architecture
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
              Modular offers and a staged approach that keeps risk small.
            </h2>
          </SectionHeadingReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {AI_MODULAR_OFFERS.map((offer, idx) => {
              const borderTop =
                idx % 3 === 0
                  ? 'border-t-[#255387] text-[#255387]'
                  : idx % 3 === 1
                  ? 'border-t-[#1B4D45] text-[#1B4D45]'
                  : 'border-t-[#9E6330] text-[#9E6330]';

              return (
                <div
                  key={offer.index}
                  className={`p-6 border border-[#D8D1C5] border-t-4 rounded-sm bg-[#FAF8F4] ${borderTop.split(' ')[0]}`}
                >
                  <span className={`font-mono text-xs font-bold tabular-nums ${borderTop.split(' ')[1]}`}>
                    {offer.index}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#111E2E] mt-1 mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5568]">{offer.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="border border-[#CBD9EB] rounded-sm p-7 bg-[#EFF4FA]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#C6D5EA]">
              <h3 className="font-editorial text-2xl font-bold text-[#111E2E]">
                Four-Stage Implementation Cadence
              </h3>
              <span className="font-mono text-xs font-semibold text-[#255387] tabular-nums">
                First measurable result typically within 30–90 days
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {AI_STAGES.map((step) => (
                <div key={step.stage} className="space-y-2 bg-white p-4 rounded-sm border border-[#D8E2F0]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#111E2E]">{step.stage}</span>
                    <span className="font-mono font-semibold text-[#9E6330] tabular-nums">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04: Qualification & Clickable Bridge to Perdura CFO */}
      <section className="border-b border-[#D8D1C5] bg-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-2xl mb-10">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4D45] mb-3">
              04 · Ideal Fit &amp; Financial Readiness
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
              Who benefits most from this engagement.
            </h2>
            <p className="text-base text-[#4A5568] mt-2">
              The strongest results come from mid-market companies with real operational complexity,
              meaningful revenue, and executive sponsorship.
            </p>
          </SectionHeadingReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
            <div className="p-8 bg-gradient-to-br from-[#1B2B3C] to-[#255387] text-[#FAF8F4] rounded-sm">
              <p className="text-xs font-bold tracking-widest uppercase text-[#D6B084] mb-4">
                Strong Fit
              </p>
              <ul className="space-y-3 text-sm text-[#E2E8F0]">
                {[
                  '$20M–$500M annual revenue profile',
                  'Active executive sponsor engaged in outcomes',
                  'Multiple repeatable functional workflows across departments',
                  'Existing ERP, CRM, and structured document systems',
                  'Commitment to pilot with formal governance and controls',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 bg-white border border-[#D8D1C5] rounded-sm flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#9A3412] mb-4">
                  Not a Fit (Yet)
                </p>
                <ul className="space-y-3 text-sm text-[#4A5568] mb-8">
                  {[
                    'No clear executive sponsor or decision owner',
                    'Unstructured financial data or undocumented core processes',
                    'Seeking AI deployment without governance or review discipline',
                    'Purchasing a point tool rather than scoping a business outcome',
                    'Expecting enterprise-wide production AI in week one',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#9A3412] mt-0.5">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Entire Perdura CFO Bridge Box is Clickable */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => onNavigateView('cfo')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigateView('cfo');
                  }
                }}
                className="p-4 bg-[#ECF4F2] border border-[#1B4D45]/40 hover:border-[#1B4D45] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold text-[#1B4D45]">
                    Need stronger financial data foundations first?
                  </p>
                  <p className="text-xs text-[#2D4F47] mt-0.5">
                    Click to explore Perdura CFO—establishing the clean P&amp;L and reporting
                    systems AI requires.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4D45] rounded-sm whitespace-nowrap shrink-0">
                  <span>Explore Perdura CFO</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AiPortfolioAndRoiSection
        onNavigateView={onNavigateView}
        onStartInquiry={onStartInquiry}
      />

      {/* 07: Three Clickable Low-Friction Entry Cards */}
      <section className="border-b border-[#D8D1C5] bg-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div>
            <SectionHeadingReveal>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
                07 · Ways to Start
              </p>
              <h3 className="font-editorial text-3xl font-bold text-[#111E2E] mb-8">
                Three low-friction entry points.
              </h3>
            </SectionHeadingReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AI_ENGAGEMENT_OPTIONS.map((option, idx) => {
                const btnColor =
                  idx === 0
                    ? 'bg-[#2A3B4C] group-hover:bg-[#255387]'
                    : idx === 1
                    ? 'bg-[#255387] group-hover:bg-[#192736]'
                    : 'bg-[#1B4D45] group-hover:bg-[#133B35]';

                return (
                  <div
                    key={option.title}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      onStartInquiry(
                        'ai-advisory',
                        `Interested in: ${option.title} (${option.meta}).`
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onStartInquiry(
                          'ai-advisory',
                          `Interested in: ${option.title} (${option.meta}).`
                        );
                      }
                    }}
                    className="group p-7 bg-white border border-[#D8D1C5] hover:border-[#255387] hover:-translate-y-0.5 rounded-sm flex flex-col justify-between transition-all duration-150 cursor-pointer"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#9E6330] tabular-nums mb-2">
                        {option.meta}
                      </p>
                      <h4 className="font-editorial text-2xl font-bold text-[#111E2E] mb-3">
                        {option.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#4A5568] mb-6">
                        {option.description}
                      </p>
                    </div>
                    <span
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white transition-colors rounded-sm whitespace-nowrap shrink-0 ${btnColor}`}
                    >
                      <span>{option.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 p-7 bg-gradient-to-br from-[#192736] to-[#255387] text-[#FAF8F4] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-widest uppercase text-[#D6B084] mb-2">
                  Dedicated AI Advisory Site
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-2">
                  Continue to the full Perdura AI Advisory platform.
                </h3>
                <p className="text-sm text-[#DCE8F7] leading-relaxed">
                  Explore detailed readiness assessments, workflow blueprints, and direct client
                  intake on our dedicated AI Advisory site at app.perduracapital.ai.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="https://app.perduracapital.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#111E2E] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] shadow-md transition-colors rounded-sm whitespace-nowrap shrink-0"
                >
                  <span>Visit app.perduracapital.ai</span>
                  <ArrowUpRight className="w-4 h-4 text-[#255387]" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry('ai-advisory', 'Requesting a 60-minute Executive AI Briefing.')
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white border border-[#5B87BD] hover:border-white transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire Here</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
