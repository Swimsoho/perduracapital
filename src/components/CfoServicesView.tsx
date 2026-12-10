import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AI_PORTFOLIO_BUILDS,
  CFO_CAPABILITIES,
  CFO_SCENARIOS,
  type ActiveView,
  type InquiryTrack,
} from '../data/perduraData';
import { CfoTrendChart } from './DataVisualizations';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface CfoServicesViewProps {
  onNavigateView: (view: ActiveView) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

export function CfoServicesView({ onNavigateView, onStartInquiry }: CfoServicesViewProps) {
  const [scenarioId, setScenarioId] = useState<'base' | 'growth' | 'conservative'>('base');
  const activeScenario =
    CFO_SCENARIOS.find((s) => s.id === scenarioId) ?? CFO_SCENARIOS[0];

  return (
    <div>
      {/* Deep Pine Emerald Hero */}
      <section className="bg-gradient-to-br from-[#102E29] via-[#17423B] to-[#1D544B] text-[#FAF8F4] border-b border-[#25695E]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigateView('capital')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#BFE2DA] hover:text-white transition-colors mb-8 cursor-pointer"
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
                Perdura CFO · perduracfo.com
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-tight text-white mb-5">
                Executive Financial Intelligence &amp; Fractional CFO Stewardship.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#D7ECE6] max-w-2xl">
                Built for growing businesses, portfolio companies, and founders who require
                institutional financial clarity without waiting for month-end closes. Perdura CFO
                transforms general ledger and banking feeds into real-time P&amp;L visibility,
                scenario forecasts, and the structured data foundation required for enterprise AI.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() =>
                  onStartInquiry(
                    'cfo-services',
                    'Interested in Perdura CFO dashboards and fractional CFO advisory.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#102E29] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Schedule CFO Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://www.perduracfo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#102E29] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] shadow-md transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Visit perduracfo.com</span>
                <ArrowUpRight className="w-4 h-4 text-[#1B4D45]" />
              </a>
            </div>
          </motion.div>

          {/* Prominent Hero Highlight: CFO & Financial Intelligence Platforms */}
          <div className="mt-8 p-4 sm:p-5 bg-white/10 border border-[#D6B084]/50 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D6B084] mb-1">
                Proven Financial &amp; CFO Build Portfolio
              </p>
              <p className="text-sm text-[#E2F0EC]">
                See the live CEO/CFO command centers, tax &amp; spend ledgers, valuation engines,
                and PE/lending underwriting portals built to replace fragmented BI subscriptions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#cfo-platforms"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#102E29] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>See CFO Platforms Below</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigateView('projects')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white border border-white/40 hover:border-white hover:bg-white/10 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore All 75+ Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Integration & Deployment Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-8 border-t border-white/15">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#D6B084] tabular-nums">
                1-Click Sync
              </div>
              <div className="text-xs text-[#C8E4DD] mt-1">
                QuickBooks, Xero, Stripe, and commercial bank feeds
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                Real-Time P&amp;L
              </div>
              <div className="text-xs text-[#C8E4DD] mt-1">
                Live operating margins without manual CSV formatting
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#93C5FD] tabular-nums">
                AI Copilot
              </div>
              <div className="text-xs text-[#C8E4DD] mt-1">
                Plain-English daily health summaries and exception alerts
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#6EE7B7] tabular-nums">
                Minutes
              </div>
              <div className="text-xs text-[#C8E4DD] mt-1">
                Rapid onboarding without protracted consulting overhead
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Financial Intelligence Preview + Live Trend Chart */}
      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4D45] mb-3">
                01 · Interactive Scenario &amp; P&amp;L Model
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
                Stress-test capital decisions before committing resources.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] mt-2">
                Illustrative executive workspace demonstrating Perdura CFO’s real-time P&amp;L
                variance tracking, 6-month trend visualization, and plain-English AI Copilot brief.
              </p>
            </SectionHeadingReveal>

            <div
              role="tablist"
              aria-label="Financial scenario model"
              className="inline-flex flex-wrap gap-1 p-1 bg-[#EAE4D8] border border-[#D8D1C5] rounded-sm"
            >
              {CFO_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={scenarioId === sc.id}
                  onClick={() => setScenarioId(sc.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scenarioId === sc.id
                      ? 'bg-[#1B4D45] text-white'
                      : 'text-[#3D4858] hover:text-[#111E2E]'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#CBE0DA] border-t-4 border-t-[#1B4D45] rounded-sm bg-[#FAF8F4] p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 pb-8 border-b border-[#D8D1C5]">
              <div>
                <div className="text-xs font-semibold text-[#526071]">Annualized Revenue</div>
                <div className="font-mono text-2xl font-semibold text-[#2A3B4C] tabular-nums mt-1">
                  {activeScenario.revenue}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#526071]">Gross Margin</div>
                <div className="font-mono text-2xl font-semibold text-[#1B4D45] tabular-nums mt-1">
                  {activeScenario.grossMargin}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#526071]">Operating EBITDA</div>
                <div className="font-mono text-2xl font-semibold text-[#255387] tabular-nums mt-1">
                  {activeScenario.ebitda}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#526071]">Cash Runway</div>
                <div className="font-mono text-2xl font-semibold text-[#9E6330] tabular-nums mt-1">
                  {activeScenario.cashRunway}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#526071]">Receivables DSO</div>
                <div className="font-mono text-2xl font-semibold text-[#111E2E] tabular-nums mt-1">
                  {activeScenario.dsoDays}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7">
                <CfoTrendChart scenarioId={scenarioId} />
              </div>
              <div className="lg:col-span-5 bg-gradient-to-br from-[#1B2B3C] to-[#255387] text-[#FAF8F4] p-6 rounded-sm flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase text-[#D6B084] mb-2">
                    AI Financial Copilot Summary
                  </p>
                  <p className="text-xs text-[#C6DAF2] mb-4">
                    Scenario · {activeScenario.label}
                  </p>
                  <p className="text-sm leading-relaxed text-[#E2E8F0]">
                    {activeScenario.copilotBrief}
                  </p>
                </div>
                <p className="text-xs text-[#A3C0E2] pt-5 mt-5 border-t border-white/15">
                  Illustrative portfolio telemetry model. Live accounts sync directly from your
                  general ledger.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto bg-white border border-[#D8D1C5] rounded-sm p-5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D1C5] text-xs font-bold text-[#526071]">
                    <th className="py-2.5 pr-4">Monthly Statement Line</th>
                    <th className="py-2.5 px-3 text-right">Actual</th>
                    <th className="py-2.5 px-3 text-right">Operating Plan</th>
                    <th className="py-2.5 px-3 text-right">Variance</th>
                    <th className="py-2.5 pl-3 text-right">Assessment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE7DC] text-sm">
                  {activeScenario.lines.map((row) => (
                    <tr key={row.account}>
                      <td className="py-3 pr-4 font-semibold text-[#111E2E]">{row.account}</td>
                      <td className="py-3 px-3 text-right font-mono text-xs sm:text-sm text-[#111E2E] tabular-nums">
                        {row.actual}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs sm:text-sm text-[#526071] tabular-nums">
                        {row.plan}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs sm:text-sm text-[#111E2E] tabular-nums">
                        {row.variance}
                      </td>
                      <td className="py-3 pl-3 text-right text-xs font-bold">
                        <span
                          className={
                            row.status === 'Favorable'
                              ? 'text-[#1B4D45]'
                              : row.status === 'Watch'
                              ? 'text-[#9A3412]'
                              : 'text-[#255387]'
                          }
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 02: Core Capabilities */}
      <section className="border-b border-[#D8D1C5] bg-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-2xl mb-12">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E6330] mb-3">
              02 · Platform &amp; Advisory Capabilities
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
              Institutional finance without full-time overhead.
            </h2>
          </SectionHeadingReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {CFO_CAPABILITIES.map((cap, idx) => {
              const borderTop =
                idx % 3 === 0
                  ? 'border-t-[#1B4D45] text-[#1B4D45]'
                  : idx % 3 === 1
                  ? 'border-t-[#9E6330] text-[#9E6330]'
                  : 'border-t-[#255387] text-[#255387]';

              return (
                <motion.div
                  key={cap.index}
                  whileHover={{ y: -4, scale: 1.015 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() =>
                    onStartInquiry(
                      'cfo-services',
                      `Interested in Perdura CFO capability: ${cap.title}.`
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onStartInquiry(
                        'cfo-services',
                        `Interested in Perdura CFO capability: ${cap.title}.`
                      );
                    }
                  }}
                  className={`p-6 bg-white border border-[#D8D1C5] border-t-4 hover:border-[#1B4D45] hover:shadow-md transition-shadow duration-150 rounded-sm cursor-pointer ${borderTop.split(' ')[0]}`}
                >
                  <span className={`font-mono text-xs font-bold tabular-nums ${borderTop.split(' ')[1]}`}>
                    {cap.index}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-[#111E2E] mt-1 mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5568]">{cap.detail}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="p-8 bg-gradient-to-br from-[#1B2B3C] to-[#255387] text-[#FAF8F4] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#D6B084] mb-2">
                Integrated Ecosystem
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-2">
                Clean financials are the prerequisite for enterprise AI.
              </h3>
              <p className="text-sm text-[#DCE8F7] leading-relaxed">
                Once Perdura CFO structures your chart of accounts, unit margins, and reporting
                cadence, our AI Advisory team can immediately deploy high-ROI finance and
                operations pilots.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://www.perduracfo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#102E29] bg-white border-2 border-[#D6B084] hover:bg-[#F4F1EA] shadow-md transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Visit Full Site (perduracfo.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#1B4D45]" />
              </a>
              <button
                type="button"
                onClick={() => onNavigateView('ai')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white border border-[#5B87BD] hover:border-white transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore AI Advisory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onStartInquiry(
                    'cfo-services',
                    'Requesting Perdura CFO platform demo and fractional CFO scope.'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white border border-[#5B87BD] hover:border-white transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire About CFO Services</span>
              </button>
            </div>
          </div>

          {/* 03: Proven CFO & Financial Intelligence Platforms */}
          <div id="cfo-platforms" className="pt-16 mt-16 border-t border-[#D8D1C5] scroll-mt-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <SectionHeadingReveal className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4D45] mb-3">
                  03 · Proven CFO &amp; Financial Intelligence Platforms
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E]">
                  Production financial portals built to replace expensive BI &amp; reporting tools.
                </h2>
                <p className="text-sm sm:text-base text-[#4A5568] mt-2 leading-relaxed">
                  Drawing on 20+ years of CFO leadership and 75+ custom builds, these financial
                  intelligence systems unify live general ledger reporting, valuation, tax/spend
                  control, and deal underwriting—available via a flat monthly fee or scoped project
                  build (contact to discuss).
                </p>
              </SectionHeadingReveal>

              <button
                type="button"
                onClick={() => onNavigateView('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#1B4D45] hover:bg-[#102E29] transition-colors rounded-sm whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
              >
                <span>Open Full Projects Showcase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AI_PORTFOLIO_BUILDS.filter(
                (item) => item.category === 'finance-cfo' || item.category === 'pe-underwriting'
              ).map((build, idx) => (
                <article
                  key={build.id}
                  className={`p-6 bg-white border border-[#D8D1C5] border-t-4 ${
                    idx < 3 ? 'border-t-[#1B4D45]' : 'border-t-[#255387]'
                  } rounded-sm flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#526071] mb-2">
                      <span className="font-bold text-[#1B4D45]">{build.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px]">{build.systemType}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#111E2E] leading-snug mb-2.5">
                      {build.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] leading-relaxed mb-5">{build.outcome}</p>
                  </div>

                  <div className="space-y-3 pt-3.5 border-t border-[#ECE7DC]">
                    <div className="text-xs text-[#3D4858]">
                      <span className="font-bold text-[#1B4D45]">Replaces: </span>
                      <span>{build.replaces}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onStartInquiry(
                          'cfo-services',
                          `Interested in CFO / Financial Platform: ${build.title} (Flat monthly fee or project-specific — contact to discuss).`
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#192736] hover:text-[#1B4D45] transition-colors cursor-pointer"
                    >
                      <span>Discuss This Platform</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
