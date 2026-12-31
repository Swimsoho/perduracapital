import { ArrowRight, Landmark } from 'lucide-react';
import { ARTICLES, AUTHOR } from '../data/articles';
import { DISCIPLINES_UPDATED, type Discipline } from '../data/disciplines';
import type { ActiveView, InquiryTrack } from '../data/perduraData';
import { articlePath, linkProps } from '../data/routes';
import { CARD_COLORS, CardIcon, CardVisual, cardTint } from './CardVisuals';
import { EditorialImage } from './EditorialImage';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface DisciplineViewProps {
  page: Discipline;
  onNavigate: (url: string) => void;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

const no = (i: number) => String(i + 1).padStart(2, '0');

// One long-form page per capital discipline (Equity, Real Estate), driven by src/data/disciplines.ts.
export function DisciplineView({ page, onNavigate, onNavigateView, onStartInquiry }: DisciplineViewProps) {
  const guides = page.guides.flatMap((slug) => ARTICLES.find((a) => a.slug === slug) ?? []);
  const cta = (
    <button
      type="button"
      onClick={() => onStartInquiry(page.inquiryTrack, page.inquiryNote)}
      className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] transition-colors duration-150 rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
    >
      <span>{page.cta}</span>
      <ArrowRight className="w-4 h-4 text-[#E2BD82]" />
    </button>
  );

  return (
    <div>
      <section className="border-b border-[#D8D1C5] bg-gradient-to-b from-[#F4F1EA] via-[#F8F6F1] to-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            {page.logo && (
              <img src={page.logo} alt={page.logoAlt ?? ""} width={482} height={378} className="h-28 sm:h-36 w-auto mb-8" />
            )}
            <a
              {...linkProps(onNavigateView, 'capital')}
              className="inline-block text-xs font-bold tracking-[0.16em] uppercase mb-4 hover:underline underline-offset-4"
              style={{ color: page.accent }}
            >
              {page.eyebrow}
            </a>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.05] tracking-tight text-[#111E2E] mb-5">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#2D3B4E] mb-4">{page.lead}</p>
            <p className="text-sm text-[#526071] mb-8">
              By{' '}
              <a {...linkProps(onNavigateView, 'about', 'founder')} className="font-semibold text-[#111E2E] underline underline-offset-2 hover:text-[#9E6330]">
                {AUTHOR.name}
              </a>
              , {AUTHOR.title} · Updated{' '}
              <time dateTime={DISCIPLINES_UPDATED}>
                {new Date(DISCIPLINES_UPDATED + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
              </time>
            </p>
            {cta}
          </div>
          <div className="lg:col-span-5">
            <div
              className="bg-white border border-[#D8D1C5] border-t-4 rounded-sm p-4"
              style={{ borderTopColor: page.accent }}
            >
              <EditorialImage
                src={page.image}
                alt={page.imageAlt}
                aspectClass="h-60 sm:h-80"
                fallbackIcon={<Landmark className="w-8 h-8 text-[#D6B084]" />}
              />
            </div>
          </div>
        </div>

        <dl className="max-w-[1200px] mx-auto px-6 pb-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {page.facts.map(([k, v]) => (
            <div
              key={k}
              className="bg-white border border-[#D8D1C5] border-t-4 rounded-sm px-5 py-4"
              style={{ borderTopColor: page.accent }}
            >
              <dt className="font-editorial text-2xl sm:text-[28px] font-bold leading-tight text-[#111E2E]">{k}</dt>
              <dd className="text-sm leading-snug text-[#4A5568] mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {page.sections.map((s, idx) => (
        <section
          key={s.label}
          className={`border-b border-[#D8D1C5] ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F1EA]'}`}
        >
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
            <SectionHeadingReveal className="max-w-3xl mb-8">
              <p className="section-eyebrow" style={{ color: page.accent }}>
                {no(idx)} · {s.label}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111E2E] leading-tight">
                {s.heading}
              </h2>
            </SectionHeadingReveal>

            {s.paragraphs && (
              <div className={idx === 0 ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-start' : ''}>
                <div className="max-w-3xl lg:col-span-7">
                  {s.paragraphs.map((p) => (
                    <p key={p} className="text-[17px] leading-[1.75] text-[#2D3B4E] mb-5">
                      {p}
                    </p>
                  ))}
                </div>
                {idx === 0 && (
                  <blockquote
                    className="lg:col-span-5 border-l-4 pl-6 py-2 font-editorial italic text-2xl sm:text-3xl leading-snug text-[#111E2E]"
                    style={{ borderLeftColor: page.accent }}
                  >
                    {page.quote}
                  </blockquote>
                )}
              </div>
            )}

            {s.list && (
              <ul className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px] text-[#111E2E] mt-2">
                {s.list.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ backgroundColor: page.accent }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {s.table && (
              <div className="overflow-x-auto border border-[#D8D1C5] rounded-sm bg-white">
                <table className="w-full min-w-[640px] text-left text-[15px]">
                  <thead>
                    <tr className="bg-[#192736] text-[#FAF8F4]">
                      {s.table.head.map((h, i) => (
                        <th key={i} scope="col" className={`px-5 py-3.5 font-semibold ${i === 2 ? 'text-[#E2BD82]' : ''}`}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DFD2]">
                    {s.table.rows.map(([label, ...cells]) => (
                      <tr key={label}>
                        <th scope="row" className="px-5 py-4 align-top font-bold text-[#111E2E] w-[22%]">
                          {label}
                        </th>
                        {cells.map((c, i) => (
                          <td
                            key={i}
                            className={`px-5 py-4 align-top leading-relaxed ${
                              i === 1 ? 'bg-[#FAF8F4] font-semibold text-[#111E2E]' : 'text-[#4A5568]'
                            }`}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {s.cards && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {s.cards.map((c, i) => {
                  const color = CARD_COLORS[i % CARD_COLORS.length];
                  return (
                    <div
                      key={c.title}
                      className="flex flex-col border border-[#D8D1C5] border-t-4 rounded-sm p-6"
                      style={cardTint(color)}
                    >
                      <div className="flex items-center gap-3.5 mb-3">
                        <CardIcon title={c.title} color={color} />
                        <div>
                          <span className="block font-mono text-xs font-bold tabular-nums" style={{ color }}>
                            {no(i)}
                          </span>
                          <h3 className="font-editorial text-2xl font-bold leading-tight text-[#111E2E]">{c.title}</h3>
                        </div>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#4A5568] grow">{c.text}</p>
                      <CardVisual title={c.title} color={color} />
                    </div>
                  );
                })}
              </div>
            )}

            {s.note && <p className="text-sm text-[#526071] mt-4">{s.note}</p>}
          </div>
        </section>
      ))}

      <section className="border-b border-[#D8D1C5] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <p className="section-eyebrow" style={{ color: page.accent }}>
            {no(page.sections.length)} · Common Questions
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] leading-tight mb-8">
            Questions we are asked most often
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
            {page.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-base font-bold text-[#111E2E] mb-1.5">{f.q}</h3>
                <p className="text-[15px] text-[#4A5568] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#D8D1C5]">
            <h2 className="font-editorial text-2xl font-bold text-[#111E2E] mb-5">Further reading</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {guides.map((a) => (
                <li key={a.slug}>
                  <a
                    href={articlePath(a)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                      e.preventDefault();
                      onNavigate(articlePath(a));
                    }}
                    className="group flex items-start justify-between gap-4 h-full border border-[#D8D1C5] hover:border-[#2A3B4C] rounded-sm p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
                  >
                    <span className="font-editorial text-lg font-bold leading-snug text-[#111E2E]">{a.title}</span>
                    <ArrowRight className="w-4 h-4 mt-1.5 shrink-0 text-[#9E6330] transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            {cta}
          </div>
        </div>
      </section>
    </div>
  );
}
