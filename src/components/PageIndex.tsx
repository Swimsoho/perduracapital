import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { slugify } from '../data/platforms';

// Jump menu under the header, built from the numbered section labels
// ("01 · Title") of whichever page is showing, plus a back-to-top button.
export function PageIndex({ pageKey }: { pageKey: string }) {
  const [items, setItems] = useState<{ id: string; no: string; title: string }[]>([]);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const found = [...document.querySelectorAll<HTMLElement>('main .section-eyebrow')].flatMap((el) => {
      const m = el.textContent?.trim().match(/^(\d\d) · (.+)$/);
      if (!m) return [];
      el.id ||= slugify(m[2]);
      return [{ id: el.id, no: m[1], title: m[2] }];
    });
    setItems(found);

    const onScroll = () => {
      setScrolled(window.scrollY > 600);
      const passed = found.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? 1e9) < 200);
      setActive(passed.at(-1)?.id ?? '');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pageKey]);

  return (
    <>
      {items.length > 1 && (
        <div className="perdura-visuals no-print sticky top-16 z-30 bg-[#F4F1EA]/95 backdrop-blur-sm border-b border-[#D8D1C5]">
          <nav aria-label="On this page" className="rail max-w-[1200px] mx-auto">
            {items.map((i) => (
              <a key={i.id} href={`#${i.id}`} className={i.id === active ? 'on' : ''} aria-current={i.id === active ? 'location' : undefined}>
                <b>{i.no}</b>
                {i.title}
              </a>
            ))}
          </nav>
        </div>
      )}
      {scrolled && (
        <button
          type="button"
          onClick={() => {
            history.pushState(null, '', location.pathname);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="no-print fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#192736] hover:bg-[#9E6330] border border-white/40 rounded-full cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to top</span>
        </button>
      )}
    </>
  );
}
