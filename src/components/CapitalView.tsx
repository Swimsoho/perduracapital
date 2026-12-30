import { useState } from 'react';
import { ArrowRight, Landmark } from 'lucide-react';
import {
  ACQUISITION_CRITERIA,
  CAPITAL_FOCUS_AREAS,
  FOUNDER_ALIGNMENT_POINTS,
  type ActiveView,
  type InquiryTrack,
} from '../data/perduraData';
import { linkProps } from '../data/routes';
import { cardTint } from './CardVisuals';
import { CompoundingHorizonChart } from './DataVisualizations';
import { EditorialImage } from './EditorialImage';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface CapitalViewProps {
  onNavigateView: (view: ActiveView) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

// The capital disciplines are the focus areas that carry long-form copy.
const DISCIPLINES = CAPITAL_FOCUS_AREAS.filter((area) => area.slug);

export function CapitalView({ onNavigateView, onStartInquiry }: CapitalViewProps) {
  const [mandateTab, setMandateTab] = useState<'criteria' | 'founders'>('criteria');
  const mandateItems =
    mandateTab === 'criteria' ? ACQUISITION_CRITERIA : FOUNDER_ALIGNMENT_POINTS;

  return (
    <div>
      <section className="border-b border-[#D8D1C5] bg-gradient-to-b from-[#F4F1EA] via-[#F8F6F1] to-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <p className="section-eyebrow text-[#9E6330]">
            Perdura Capital · Equity, Real Estate &amp; Lending
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.04] tracking-tight text-[#111E2E] mb-5 max-w-4xl">
            Permanent Capital Across Equity, Real Estate &amp; Lending.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D3B4E] max-w-2xl mb-8">
            We deploy patient, owner-aligned capital through three disciplines: permanent equity
            in essential mid-market businesses, income-producing real estate, and structured
            lending for enduring operators and sponsors.
          </p>

          <nav aria-label="Capital disciplines" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DISCIPLINES.map((area) => (
              <a
                key={area.slug}
                href={`#${area.slug}`}
                style={{ borderTopColor: area.accentColor }}
                className="group flex items-center justify-between gap-3 px-5 py-4 bg-white border border-[#D8D1C5] border-t-4 hover:border-[#2A3B4C] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
              >
                <div>
                  <div className="font-editorial text-2xl font-bold text-[#111E2E]">
                    {area.title}
                  </div>
                  <div className="text-xs font-semibold" style={{ color: area.accentColor }}>
                    {area.subtitle}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: area.accentColor }}
                />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {DISCIPLINES.map((area, idx) => (
        <section
          key={area.slug}
          id={area.slug}
          className={`scroll-mt-16 border-b border-[#D8D1C5] ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F1EA]'}`}
        >
          <div className="max-w-[1200px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-last' : ''}`}>
              <div
                className="bg-white border border-[#D8D1C5] border-t-4 rounded-sm p-4"
                style={{ borderTopColor: area.accentColor }}
              >
                <EditorialImage
                  src={area.image}
                  alt={area.imageAlt}
                  aspectClass="h-60 sm:h-72"
                  fallbackIcon={<Landmark className="w-8 h-8 text-[#D6B084]" />}
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeadingReveal>
                <p
                  className="text-xs font-bold tracking-[0.16em] uppercase mb-3"
                  style={{ color: area.accentColor }}
                >
                  {area.index} · {area.subtitle}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight mb-4">
                  {area.title}
                </h2>
              </SectionHeadingReveal>
              <p className="text-base leading-relaxed text-[#4A5568] mb-6">{area.detail}</p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#111E2E] mb-7">
                {area.focus?.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                      style={{ backgroundColor: area.accentColor }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onStartInquiry(
                    area.inquiryTrack,
                    `Inquiry regarding ${area.title}: ${area.subtitle}.`
                  )
                }
                className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold transition-colors duration-150 rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C] ${
                  area.targetView
                    ? 'text-[#2A3B4C] bg-white border-2 border-[#2A3B4C] hover:bg-[#2A3B4C] hover:text-[#FAF8F4]'
                    : 'text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330]'
                }`}
              >
                <span>Discuss {area.title}</span>
                <ArrowRight className={`w-4 h-4 ${area.targetView ? '' : 'text-[#E2BD82]'}`} />
              </button>
              {area.targetView && (
                <a
                  {...linkProps(onNavigateView, area.targetView)}
                  className="order-first inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FAF8F4] border-2 border-transparent hover:brightness-125 transition duration-150 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
                  style={{ backgroundColor: area.accentColor }}
                >
                  Read the full {area.title.toLowerCase().replace(/ investments| & banking/, '')} story
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Investment Mandate + Compounding Data Visualization */}
      <section className="border-b border-[#D8D1C5] bg-[#F4F1EA]">
        <div className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#D8D1C5]">
            <SectionHeadingReveal className="max-w-2xl">
              <p className="section-eyebrow text-[#9E6330]">
                04 · Investment Mandate &amp; Compounding Thesis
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
                    className="p-5 border border-[#D8D1C5] border-t-4 rounded-sm"
                    style={cardTint(accentClass.match(/#\w{6}/)![0])}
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

    </div>
  );
}
