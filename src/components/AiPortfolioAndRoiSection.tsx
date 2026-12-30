import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AI_PORTFOLIO_BUILDS,
  AI_PORTFOLIO_CATEGORIES,
  AI_PRICING_MODELS,
  AI_REPLACEMENT_MATRIX,
  type ActiveView,
  type InquiryTrack,
  type PortfolioCategoryId,
} from '../data/perduraData';
import { platformHref } from '../data/platforms';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface AiPortfolioAndRoiSectionProps {
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

const LOADED_HOURLY_RATE = 65;

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function AiPortfolioAndRoiSection({
  onNavigateView,
  onStartInquiry,
}: AiPortfolioAndRoiSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [replacedSoftwareMonthly, setReplacedSoftwareMonthly] = useState(3500);
  const [replacedAgencyMonthly, setReplacedAgencyMonthly] = useState(3000);
  const [hoursSavedWeekly, setHoursSavedWeekly] = useState(40);
  const [targetMonthlyFee, setTargetMonthlyFee] = useState(6000);

  const visibleBuilds = useMemo(() => {
    if (activeCategory === 'all') return AI_PORTFOLIO_BUILDS;
    return AI_PORTFOLIO_BUILDS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const directCashSavings = replacedSoftwareMonthly + replacedAgencyMonthly;
  const laborCapacityValue = Math.round(hoursSavedWeekly * 4.33 * LOADED_HOURLY_RATE);
  const totalMonthlyImpact = directCashSavings + laborCapacityValue;
  const netMonthlyBenefit = totalMonthlyImpact - targetMonthlyFee;
  const annualNetImpact = netMonthlyBenefit * 12;
  const roiMultiple = totalMonthlyImpact / targetMonthlyFee;
  const directSoftwareCoveragePct = Math.min(
    999,
    Math.round((directCashSavings / targetMonthlyFee) * 100)
  );

  const handleRequestAudit = () => {
    const summaryNote = [
      `Interested in a Flat Monthly Fee or Project-Specific AI & Operations engagement (Contact to Discuss).`,
      `Estimated monthly spend replaceable: ${formatCurrency(directCashSavings)}/mo (${formatCurrency(replacedSoftwareMonthly)} software + ${formatCurrency(replacedAgencyMonthly)} agency/SEO/reporting).`,
      `Estimated operational hours reclaimed: ${hoursSavedWeekly} hrs/wk (~${formatCurrency(totalMonthlyImpact)}/mo total impact vs ${formatCurrency(targetMonthlyFee)}/mo benchmark, ${roiMultiple.toFixed(1)}x ROI).`,
    ].join(' ');
    onStartInquiry('ai-advisory', summaryNote);
  };

  return (
    <>
      {/* 05: Production Build Portfolio */}
      <section id="ai-portfolio" className="border-b border-[#D8D1C5] bg-white scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="section-eyebrow text-[#255387]">
                05 · Proven Build Portfolio
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight">
                75+ custom portals, vertical ERPs, and AI engines delivered.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mt-3">
                Every engagement is backed by real production builds—spanning executive CFO
                command centers, private equity underwriting desks, vertical ERPs, and high-intent
                SEO/AEO video growth engines. Client specifics remain strictly confidential.
              </p>
            </SectionHeadingReveal>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateView('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#255387] hover:bg-[#192736] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open All Platforms</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono text-[#526071] tabular-nums">
                Showing {visibleBuilds.length} of {AI_PORTFOLIO_BUILDS.length} core archetypes
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter build portfolio by domain"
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
                      ? 'bg-[#255387] text-white'
                      : 'text-[#3D4858] hover:text-[#111E2E] hover:bg-white/70'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleBuilds.map((build, idx) => {
              const topAccent =
                idx % 3 === 0
                  ? 'border-t-[#255387]'
                  : idx % 3 === 1
                  ? 'border-t-[#1B4D45]'
                  : 'border-t-[#9E6330]';

              return (
                <article
                  key={build.id}
                  className={`p-6 bg-[#FAF8F4] border border-[#D8D1C5] border-t-4 ${topAccent} rounded-sm flex flex-col justify-between relative hover:border-[#255387] transition-colors`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#526071] mb-2">
                      <span className="font-semibold text-[#255387]">{build.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px]">{build.systemType}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#111E2E] leading-snug mb-2.5">
                      {build.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] leading-relaxed mb-5">{build.outcome}</p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E5DFD2] text-xs text-[#3D4858]">
                    <span className="font-bold text-[#1B4D45]">Replaces: </span>
                    <span>{build.replaces}</span>
                    <a href={platformHref(build.id)} className="mt-3 flex w-fit items-center gap-1.5 text-xs font-bold px-3.5 py-2 text-white bg-[#192736] hover:bg-[#9E6330] rounded-sm transition-colors after:absolute after:inset-0">
                      <span>See How It Works</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06: Pricing Models (Flat Monthly Fee vs Project-Specific) & Self-Funding ROI */}
      <section className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <SectionHeadingReveal className="max-w-3xl mb-12">
            <p className="section-eyebrow text-[#1B4D45]">
              06 · Pricing &amp; Self-Funding ROI
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight">
              Flat monthly fee for all AI needs—or scoped by project. Built to pay for itself.
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed mt-3">
              By uniting CFO financial discipline with hands-on operations and AI engineering, we
              streamline processes, consolidate redundant SaaS subscriptions, and deliver websites,
              SEO, and AEO video growth—so net savings exceed your investment. Contact us to scope
              your exact fee.
            </p>
          </SectionHeadingReveal>

          {/* 2 Clear Pricing Structures: Flat Monthly Fee vs Project-Specific (Contact to Discuss) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {AI_PRICING_MODELS.map((model, idx) => {
              const isPrimary = idx === 0;
              return (
                <div
                  key={model.id}
                  className={`p-7 sm:p-8 rounded-sm border flex flex-col justify-between ${
                    isPrimary
                      ? 'bg-[#192736] text-[#FAF8F4] border-[#192736] border-t-4 border-t-[#D6B084]'
                      : 'bg-white text-[#111E2E] border-[#D8D1C5] border-t-4 border-t-[#255387]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${
                          isPrimary ? 'text-[#D6B084]' : 'text-[#255387]'
                        }`}
                      >
                        {model.badge}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isPrimary ? 'text-[#6EE7B7]' : 'text-[#1B4D45]'
                        }`}
                      >
                        {model.pricingLabel}
                      </span>
                    </div>
                    <h3
                      className={`font-editorial text-2xl sm:text-3xl font-bold mb-2.5 ${
                        isPrimary ? 'text-white' : 'text-[#111E2E]'
                      }`}
                    >
                      {model.name}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isPrimary ? 'text-[#DCE8F7]' : 'text-[#4A5568]'
                      }`}
                    >
                      {model.tagline}
                    </p>
                    <ul className="space-y-2.5 text-sm mb-6">
                      {model.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPrimary ? 'text-[#6EE7B7]' : 'text-[#1B4D45]'
                            }`}
                          />
                          <span className={isPrimary ? 'text-[#E2E8F0]' : 'text-[#3D4858]'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isPrimary ? 'border-white/15' : 'border-[#ECE7DC]'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium ${
                        isPrimary ? 'text-[#C6DAF2]' : 'text-[#526071]'
                      }`}
                    >
                      {model.idealFor}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onStartInquiry(
                          'ai-advisory',
                          `Interested in ${model.name} (${model.pricingLabel}).`
                        )
                      }
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPrimary
                          ? 'bg-[#D6B084] text-[#192736] hover:bg-[#E5C69F]'
                          : 'bg-[#2A3B4C] text-white hover:bg-[#255387]'
                      }`}
                    >
                      <span>{model.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive ROI & Software Replacement Calculator */}
          <div className="bg-white border border-[#D8D1C5] border-t-4 border-t-[#1B4D45] rounded-sm p-6 sm:p-8 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Sliders */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#1B4D45] mb-1">
                    Interactive Self-Funding ROI Model
                  </p>
                  <h3 className="font-editorial text-2xl font-bold text-[#111E2E]">
                    See how replacing tools &amp; manual work pays for the fee
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5568] mt-1">
                    Adjust your current SaaS spend, outside agencies, and reclaimed team hours to
                    model monthly payback against a benchmark flat monthly retainer.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#111E2E] mb-1.5">
                    <label htmlFor="roi-software">
                      Redundant SaaS, BI &amp; Point Software Replaced
                    </label>
                    <span className="font-mono text-sm font-bold text-[#255387] tabular-nums">
                      {formatCurrency(replacedSoftwareMonthly)}/mo
                    </span>
                  </div>
                  <input
                    id="roi-software"
                    type="range"
                    min={500}
                    max={15000}
                    step={250}
                    value={replacedSoftwareMonthly}
                    onChange={(e) => setReplacedSoftwareMonthly(Number(e.target.value))}
                    className="w-full accent-[#255387] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#526071] mt-1">
                    <span>$500/mo</span>
                    <span>$7,500/mo</span>
                    <span>$15,000/mo</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#111E2E] mb-1.5">
                    <label htmlFor="roi-agency">
                      External Web, SEO, Video &amp; Reporting Retainers Replaced
                    </label>
                    <span className="font-mono text-sm font-bold text-[#255387] tabular-nums">
                      {formatCurrency(replacedAgencyMonthly)}/mo
                    </span>
                  </div>
                  <input
                    id="roi-agency"
                    type="range"
                    min={0}
                    max={12000}
                    step={250}
                    value={replacedAgencyMonthly}
                    onChange={(e) => setReplacedAgencyMonthly(Number(e.target.value))}
                    className="w-full accent-[#255387] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#526071] mt-1">
                    <span>$0/mo</span>
                    <span>$6,000/mo</span>
                    <span>$12,000/mo</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#111E2E] mb-1.5">
                    <label htmlFor="roi-hours">
                      Finance &amp; Operations Hours Streamlined Weekly (at ${LOADED_HOURLY_RATE}
                      /hr)
                    </label>
                    <span className="font-mono text-sm font-bold text-[#1B4D45] tabular-nums">
                      {hoursSavedWeekly} hrs/wk
                    </span>
                  </div>
                  <input
                    id="roi-hours"
                    type="range"
                    min={5}
                    max={120}
                    step={5}
                    value={hoursSavedWeekly}
                    onChange={(e) => setHoursSavedWeekly(Number(e.target.value))}
                    className="w-full accent-[#1B4D45] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#526071] mt-1">
                    <span>5 hrs/wk</span>
                    <span>60 hrs/wk</span>
                    <span>120 hrs/wk</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#ECE7DC]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#111E2E] mb-1.5">
                    <label htmlFor="roi-fee">
                      Illustrative Monthly Flat-Fee Benchmark (Contact for Quote)
                    </label>
                    <span className="font-mono text-sm font-bold text-[#9E6330] tabular-nums">
                      {formatCurrency(targetMonthlyFee)}/mo
                    </span>
                  </div>
                  <input
                    id="roi-fee"
                    type="range"
                    min={2500}
                    max={15000}
                    step={500}
                    value={targetMonthlyFee}
                    onChange={(e) => setTargetMonthlyFee(Number(e.target.value))}
                    className="w-full accent-[#9E6330] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#526071] mt-1">
                    <span>$2,500/mo</span>
                    <span>$8,500/mo</span>
                    <span>$15,000/mo</span>
                  </div>
                </div>
              </div>

              {/* ROI Summary Panel */}
              <div className="lg:col-span-6 bg-[#102E29] text-[#FAF8F4] p-6 sm:p-7 rounded-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#D6B084]">
                      Projected Monthly Economics
                    </span>
                    <span className="font-mono text-xs text-[#A7F3D0] tabular-nums">
                      {directCashSavings >= targetMonthlyFee
                        ? '100%+ Cash Self-Funding'
                        : `${directSoftwareCoveragePct}% Covered by Cash Cuts`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                    <div>
                      <div className="text-xs text-[#C8E4DD]">Direct Software &amp; Agency Cuts</div>
                      <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                        {formatCurrency(directCashSavings)}
                        <span className="text-xs font-normal text-[#A7F3D0]">/mo</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#C8E4DD]">Process Capacity Reclaimed</div>
                      <div className="font-mono text-2xl font-bold text-[#93C5FD] tabular-nums mt-1">
                        {formatCurrency(laborCapacityValue)}
                        <span className="text-xs font-normal text-[#BFDBFE]">/mo</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#C8E4DD]">Total Monthly Value Created</div>
                      <div className="font-mono text-2xl font-bold text-[#D6B084] tabular-nums mt-1">
                        {formatCurrency(totalMonthlyImpact)}
                        <span className="text-xs font-normal text-[#E5D5BF]">/mo</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#C8E4DD]">Illustrative Monthly Benchmark</div>
                      <div className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                        {formatCurrency(targetMonthlyFee)}
                        <span className="text-xs font-normal text-[#C8E4DD]">/mo</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/10 rounded-sm border border-white/15 mb-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#E2F0EC]">
                        Estimated Net Monthly Gain ({roiMultiple.toFixed(1)}× Return)
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#6EE7B7] tabular-nums">
                        {netMonthlyBenefit >= 0 ? '+' : ''}
                        {formatCurrency(netMonthlyBenefit)}/mo
                      </span>
                    </div>
                    <p className="text-xs text-[#C8E4DD] mt-1.5 tabular-nums">
                      Annualized net impact: {annualNetImpact >= 0 ? '+' : ''}
                      {formatCurrency(annualNetImpact)}/year ·{' '}
                      {directCashSavings >= targetMonthlyFee
                        ? 'Direct software & agency cuts alone exceed the benchmark fee.'
                        : 'Combines direct SaaS consolidation with recaptured team capacity.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRequestAudit}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#102E29] bg-[#D6B084] hover:bg-[#E5C69F] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact to Discuss &amp; Request ROI Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* What We Replace Matrix */}
          <div className="bg-white border border-[#D8D1C5] rounded-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-[#2A3B4C] text-[#FAF8F4] text-xs font-bold uppercase tracking-wider">
              <div className="px-6 py-3.5 border-b md:border-b-0 md:border-r border-white/15">
                What Companies Currently Overpay For
              </div>
              <div className="px-6 py-3.5 text-[#D6B084]">
                What Perdura Replaces It With (Flat Monthly Fee)
              </div>
            </div>
            <div className="divide-y divide-[#ECE7DC]">
              {AI_REPLACEMENT_MATRIX.map((row) => (
                <div key={row.legacyCost} className="grid grid-cols-1 md:grid-cols-2 text-sm">
                  <div className="px-6 py-4 text-[#526071] md:border-r border-[#ECE7DC]">
                    {row.legacyCost}
                  </div>
                  <div className="px-6 py-4 font-medium text-[#111E2E] bg-[#FAF8F4]">
                    {row.perduraSolution}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
