import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { slugify } from '../data/platforms';

// Jump menu under the header, built from the numbered section labels
// ("01 · Title") of whichever page is showing, plus a back-to-top button.
export function PageIndex({ pageKey }: { pageKey: string }) {
  const [items, setItems] = useState<{ id: string; no: string; title: string }[]>([]);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  // Keep the current section's pill in view when the menu scrolls sideways (phones).
  useEffect(() => {
    const pill = navRef.current?.querySelector<HTMLElement>('[data-on]');
    if (pill) navRef.current!.scrollTo({ left: pill.offsetLeft - 24, behavior: 'smooth' });
  }, [active]);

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
      setProgress((window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100);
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
        <div className="no-print sticky top-16 z-30 bg-[#192736] border-b border-[#9E6330]">
          <div className="max-w-[1200px] mx-auto px-6 h-[52px] flex items-center gap-5">
            <span className="hidden md:block shrink-0 pr-5 border-r border-white/20 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D6B084]">
              On this page
            </span>
            <nav
              ref={navRef}
              aria-label="On this page"
              className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] -mx-2 px-2"
            >
              {items.map((i) => {
                const on = i.id === active;
                return (
                  <a
                    key={i.id}
                    href={`#${i.id}`}
                    data-on={on || undefined}
                    aria-current={on ? 'location' : undefined}
                    className={`shrink-0 inline-flex items-baseline gap-2 pl-3 pr-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${
                      on ? 'bg-[#F4F1EA] text-[#111E2E]' : 'text-[#DCE3EC] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className={`font-editorial italic text-[17px] leading-none ${on ? 'text-[#9E6330]' : 'text-[#D6B084]'}`}>
                      {i.no}
                    </span>
                    {i.title}
                  </a>
                );
              })}
            </nav>
          </div>
          {/* How far down the page the reader is */}
          <div aria-hidden="true" className="absolute left-0 bottom-0 h-[3px] bg-[#D6B084]" style={{ width: `${progress}%` }} />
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
