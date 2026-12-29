import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { ARTICLES, ARTICLES_PUBLISHED, AUTHOR, type Article } from '../data/articles';
import type { ActiveView } from '../data/perduraData';
import { ROUTES, articlePath, linkProps } from '../data/routes';
import { SectionHeadingReveal } from './SectionHeadingReveal';

interface ResourcesViewProps {
  article?: Article;
  onNavigate: (url: string) => void;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
}

// Rendered by scripts/resource-videos.mjs into public/videos.
const VIDEOS = [
  {
    file: 'permanent-capital',
    title: 'Permanent Capital, Explained',
    summary: 'What it means to invest with no fund clock and no forced exit.',
  },
  {
    file: 'three-disciplines',
    title: 'Three Disciplines of Capital',
    summary: 'How equity, real estate, and lending work together in one portfolio.',
  },
  {
    file: 'power-of-patience',
    title: 'The Power of Patience',
    summary: 'An illustration of how the same return compounds over 5, 15, and 25 years.',
  },
];

export function ResourcesView({ article, onNavigate, onNavigateView }: ResourcesViewProps) {
  // Real links (crawlable, open-in-new-tab works) that navigate in-app on a plain click.
  const link = (url: string) => ({
    href: url,
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate(url);
    },
  });

  const card = (a: Article) => (
    <a
      key={a.slug}
      {...link(articlePath(a))}
      style={{ borderTopColor: a.accent }}
      className="group flex flex-col bg-white border border-[#D8D1C5] border-t-4 hover:border-[#2A3B4C] rounded-sm p-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
    >
      <span className="text-xs font-bold tracking-[0.16em] uppercase mb-3" style={{ color: a.accent }}>
        {a.category}
      </span>
      <span className="font-editorial text-2xl font-bold leading-snug text-[#111E2E] mb-3">
        {a.title}
      </span>
      <span className="text-sm leading-relaxed text-[#4A5568] mb-5">{a.description}</span>
      <span className="mt-auto flex items-center justify-between text-xs font-semibold text-[#4A5568]">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> {a.minutes} min read
        </span>
        <span className="inline-flex items-center gap-1" style={{ color: a.accent }}>
          Read <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  );

  if (article) {
    const more = ARTICLES.filter((a) => a !== article)
      .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
      .slice(0, 3);

    return (
      <div>
        <article className="bg-white border-b border-[#D8D1C5]">
          <div className="max-w-[760px] mx-auto px-6 py-14 lg:py-20">
            <a
              {...link(ROUTES.resources.path)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E6330] hover:text-[#2A3B4C] mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> All resources
            </a>
            <p
              className="text-xs font-bold tracking-[0.16em] uppercase mb-3.5"
              style={{ color: article.accent }}
            >
              {article.category} · {article.minutes} min read
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#111E2E] mb-5">
              {article.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#2D3B4E] mb-5">{article.description}</p>
            <p className="text-sm text-[#4A5568] mb-10">
              By{' '}
              <a
                {...linkProps(onNavigateView, 'about', 'founder')}
                className="font-semibold text-[#111E2E] underline underline-offset-2 hover:text-[#9E6330]"
              >
                {AUTHOR.name}
              </a>
              , {AUTHOR.title} of Perdura Capital ·{' '}
              <time dateTime={article.published ?? ARTICLES_PUBLISHED}>
                {new Date(article.published ?? ARTICLES_PUBLISHED).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  timeZone: 'UTC',
                })}
              </time>
            </p>

            <aside
              className="bg-[#F4F1EA] border border-[#D8D1C5] border-l-4 rounded-sm p-6 mb-10"
              style={{ borderLeftColor: article.accent }}
            >
              <h2 className="font-editorial text-2xl font-bold text-[#111E2E] mb-3">Key takeaways</h2>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#111E2E]">
                {article.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0 mt-2.5"
                      style={{ backgroundColor: article.accent }}
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {article.sections.map((s) => (
              <section key={s.heading} className="mb-9">
                <h2 className="font-editorial text-[28px] sm:text-3xl font-bold leading-tight text-[#111E2E] mb-3.5">
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-[17px] leading-[1.75] text-[#2D3B4E] mb-4">
                    {p}
                  </p>
                ))}
                {s.table && (
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full min-w-[520px] text-left text-[15px] leading-relaxed border border-[#D8D1C5]">
                      <thead className="bg-[#F4F1EA] text-[#111E2E]">
                        <tr>
                          {s.table.head.map((h, i) => (
                            <th key={i} scope="col" className="px-3.5 py-2.5 font-bold border-b border-[#D8D1C5]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="text-[#2D3B4E]">
                        {s.table.rows.map((row) => (
                          <tr key={row[0]} className="border-b border-[#ECE7DC] align-top">
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th key={i} scope="row" className="px-3.5 py-2.5 font-semibold text-[#111E2E]">
                                  {cell}
                                </th>
                              ) : (
                                <td key={i} className="px-3.5 py-2.5">
                                  {cell}
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.steps && (
                  <ol className="list-decimal pl-6 space-y-2 text-[17px] leading-[1.7] text-[#2D3B4E] mb-4">
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
                {s.note && <p className="text-sm leading-relaxed text-[#526071] mb-4">{s.note}</p>}
              </section>
            ))}

            {article.faq && (
              <section className="mb-9">
                <h2 className="font-editorial text-[28px] sm:text-3xl font-bold leading-tight text-[#111E2E] mb-3.5">
                  Frequently asked questions
                </h2>
                {article.faq.map((f) => (
                  <div key={f.q} className="mb-5">
                    <h3 className="text-lg font-bold text-[#111E2E] mb-1.5">{f.q}</h3>
                    <p className="text-[17px] leading-[1.75] text-[#2D3B4E]">{f.a}</p>
                  </div>
                ))}
              </section>
            )}

            {article.sources && (
              <section className="mb-9">
                <h2 className="font-editorial text-2xl font-bold text-[#111E2E] mb-3">Sources</h2>
                <ul className="list-disc pl-6 space-y-1.5 text-[15px] leading-relaxed text-[#2D3B4E]">
                  {article.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="underline underline-offset-2 hover:text-[#9E6330]"
                      >
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <button
              type="button"
              onClick={() => onNavigateView(article.related)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
            >
              {article.relatedLabel} <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs leading-relaxed text-[#526071] mt-10 pt-6 border-t border-[#D8D1C5]">
              This article is general information for business owners and investors. It is not
              investment, legal, tax, or accounting advice, and it is not an offer of any security
              or loan. Speak with qualified advisers about your own circumstances.
            </p>
          </div>
        </article>

        <section className="bg-[#F4F1EA] border-b border-[#D8D1C5]">
          <div className="max-w-[1200px] mx-auto px-6 py-16">
            <h2 className="font-editorial text-3xl font-bold text-[#111E2E] mb-6">Keep reading</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">{more.map(card)}</div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-[#D8D1C5] bg-gradient-to-b from-[#F4F1EA] via-[#F8F6F1] to-[#ECE7DC]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <p className="section-eyebrow text-[#9E6330].5">
            Perdura Capital · Resources
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.04] tracking-tight text-[#111E2E] mb-5 max-w-4xl">
            Guides &amp; Videos for Owners, Operators &amp; Investors.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#2D3B4E] max-w-2xl">
            Plain-English explanations of how permanent capital, equity, real estate, lending,
            AI, and financial leadership work in the mid-market.
          </p>
        </div>
      </section>

      <section id="videos" className="scroll-mt-16 bg-[#111E2E] border-b border-[#D8D1C5]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <SectionHeadingReveal>
            <p className="section-eyebrow text-[#D6B084]">
              Watch
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FAF8F4] mb-8">
              Short Films on How We Think
            </h2>
          </SectionHeadingReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEOS.map((v) => (
              <figure key={v.file}>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={`/videos/${v.file}.jpg`}
                  aria-label={v.title}
                  className="w-full aspect-video bg-[#192736] border border-[#2A3B4C] rounded-sm"
                >
                  <source src={`/videos/${v.file}.mp4`} type="video/mp4" />
                </video>
                <figcaption className="mt-3.5">
                  <div className="font-editorial text-2xl font-bold text-[#FAF8F4]">{v.title}</div>
                  <div className="text-sm leading-relaxed text-[#CBD5E1] mt-1">{v.summary}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="articles" className="scroll-mt-16 bg-[#F4F1EA] border-b border-[#D8D1C5]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <SectionHeadingReveal>
            <p className="section-eyebrow text-[#9E6330]">Read</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111E2E] mb-8">
              Guides &amp; Articles
            </h2>
          </SectionHeadingReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ARTICLES.map(card)}
          </div>
        </div>
      </section>
    </div>
  );
}
