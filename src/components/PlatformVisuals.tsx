import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CATEGORY_FLOW, CATEGORY_RANK, STAGES, SHOWCASES, platformHref, slugify, type Showcase } from '../data/platforms';
import type { InquiryTrack } from '../data/perduraData';

const no = (i: number) => String(i + 1).padStart(2, '0');
const color = (i: number) => ({ '--c': `var(--d${i + 1})` }) as React.CSSProperties;

// One strip for the whole build portfolio: a segment per category, sized by platforms built.
function CategoryBar({ current }: { current?: Showcase['category'] }) {
  return (
    <div
      className="eco-bar"
      role="img"
      aria-label={`Platforms built by category: ${CATEGORY_RANK.map((c) => `${c.label} ${c.items.length}`).join(', ')}`}
    >
      {CATEGORY_RANK.map((c, i) => (
        <span key={c.id} style={{ ...color(i), flex: c.items.length, borderBottom: `4px solid ${current === c.id ? 'var(--navy)' : 'transparent'}` }}>
          <b>{no(i)}</b>
          {c.label}
        </span>
      ))}
    </div>
  );
}

// Whole portfolio at a glance: the bar, then a tile per category whose rows open each platform.
export function PlatformsOverview({ onOpenAll }: { onOpenAll: () => void }) {
  return (
    <div className="perdura-visuals">
      <CategoryBar />
      <div className="tiles">
        {CATEGORY_RANK.map((c, i) => (
          <section key={c.id} style={color(i)}>
            <h4>
              <i>{no(i)}</i>
              {c.label}
              <b>{c.items.length}</b>
            </h4>
            {c.items.slice(0, 5).map((p) => (
              <a key={p.title} className="pv" href={platformHref(slugify(p.title))}>
                <span>{p.title}</span>
                <b>{p.type}</b>
              </a>
            ))}
            {c.items.length > 5 && (
              <button type="button" className="pv" onClick={onOpenAll}>
                <span>All {c.items.length} in this category</span>
                <b>Open</b>
              </button>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

interface PlatformShowcaseModalProps {
  slug: string | null;
  onClose: () => void;
  onOpenAll: () => void;
  onStartInquiry: (track: InquiryTrack, note?: string) => void;
}

// What a platform does, drawn before the visitor is asked to get in touch.
export function PlatformShowcaseModal({ slug, onClose, onOpenAll, onStartInquiry }: PlatformShowcaseModalProps) {
  const p = SHOWCASES.find((s) => s.slug === slug);

  useEffect(() => {
    if (!p) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p, onClose]);

  if (!p) return null;
  const rank = CATEGORY_RANK.findIndex((c) => c.id === p.category);
  const category = CATEGORY_RANK[rank];
  const siblings = category.items.filter((s) => s.title !== p.title).slice(0, 6);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="platform-modal-title"
      className="perdura-visuals fixed inset-0 z-50 overflow-y-auto bg-[#0A1A38]/70 p-3 sm:p-6"
      onClick={onClose}
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <header>
          <div>
            <small>
              {no(rank)} · {category.label} · {p.type}
            </small>
            <h2 id="platform-modal-title">{p.title}</h2>
            <p>{p.summary}</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </header>

        <div className="body">
          <h3>How a platform like this runs</h3>
          <p>Every build follows the same seven stages. A person always approves before anything is posted.</p>
          <div className="flow">
            {STAGES.map(([name, who], i) => (
              <div key={name} style={{ '--c': `var(--s${i + 1})` } as React.CSSProperties}>
                <b>
                  <span className="chip">{i + 1}</span>
                  {name}
                </b>
                {CATEGORY_FLOW[p.category][i]}
                <em>{who}</em>
              </div>
            ))}
          </div>

          {p.replaces && (
            <>
              <h4>What it replaces</h4>
              <ol className="steps">
                {p.replaces.split(/,\s*(?:and\s+)?|\s+and\s+/).map((r) => (
                  <li key={r}>
                    <b>{r.charAt(0).toUpperCase() + r.slice(1)}</b>
                  </li>
                ))}
              </ol>
            </>
          )}

          <h4>Where it sits among the platforms we have built</h4>
          <CategoryBar current={p.category} />
          {siblings.length > 0 && (
            <div className="tiles">
              <section style={color(rank)}>
                <h4>
                  <i>{no(rank)}</i>
                  More in {category.label}
                  <b>{category.items.length}</b>
                </h4>
                {siblings.map((s) => (
                  <a key={s.title} className="pv" href={platformHref(slugify(s.title))}>
                    <span>{s.title}</span>
                    <b>{s.type}</b>
                  </a>
                ))}
              </section>
            </div>
          )}

          <p className="actions">
            <button
              type="button"
              className="btn primary"
              onClick={() =>
                onStartInquiry(
                  p.category === 'finance-cfo' ? 'cfo-services' : 'ai-advisory',
                  p.perdura ? `Interested in access to ${p.title}.` : `Interested in a platform like: ${p.title} (${p.type}).`
                )
              }
            >
              {p.perdura ? 'Request access' : 'Discuss this platform'}
            </button>
            <button type="button" className="btn" onClick={onOpenAll}>
              See all platforms
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
