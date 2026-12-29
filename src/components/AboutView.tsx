import { ArrowRight } from 'lucide-react';
import { AUTHOR } from '../data/articles';
import type { ActiveView } from '../data/perduraData';
import { ROUTES, linkProps } from '../data/routes';

// Company facts as stated by the founder; also written to structured data in vite.config.ts.
export const COMPANY = {
  founded: '2025',
  city: 'New York',
  bio: [
    'Craig Swimmer is the Founder and CEO of Perdura Capital, based in New York. Over 30 years as a CFO, business coach and advisor, Craig has worked on multiple private equity deals and built deep financial and operational expertise.',
    'Craig founded Perdura Capital in 2025 to put that experience to work for mid-sized companies, combining long-term capital, hands-on financial leadership, practical AI and custom-built platforms.',
  ],
};

const FACTS: [string, string][] = [
  ['Founded', COMPANY.founded],
  ['Headquarters', `${COMPANY.city}, United States`],
  [AUTHOR.title, AUTHOR.name],
  ['Clients', 'Mid-sized companies, owners and investors across the United States'],
  ['Services', 'Permanent capital, fractional CFO services, AI advisory, custom business platforms'],
];

const SERVICES: { view: ActiveView; name: string; text: string }[] = [
  {
    view: 'capital',
    name: 'Permanent capital',
    text: 'Long-term, owner-aligned capital through equity in mid-market businesses, income-producing real estate, and structured lending.',
  },
  {
    view: 'cfo',
    name: 'Fractional CFO services',
    text: 'Senior financial leadership on a part-time basis: real-time reporting, cash forecasting, and scenario planning.',
  },
  {
    view: 'ai',
    name: 'AI advisory',
    text: 'Vendor-neutral advice on where AI pays off, with governance and bounded pilots.',
  },
  {
    view: 'projects',
    name: 'Custom business platforms',
    text: 'More than 75 custom platforms, ERPs, and dashboards built across finance, lending, real estate, and logistics.',
  },
];

export function AboutView({ onNavigateView }: { onNavigateView: (view: ActiveView) => void }) {
  return (
    <div className="bg-white border-b border-[#D8D1C5]">
      <div className="max-w-[760px] mx-auto px-6 py-14 lg:py-20">
        <p className="section-eyebrow text-[#9E6330]">About</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#111E2E] mb-5">
          About Perdura Capital
        </h1>
        <p className="text-lg leading-relaxed text-[#2D3B4E] mb-10">
          Perdura Capital is a {COMPANY.city}-based firm, founded in {COMPANY.founded}, that
          provides long-term capital, fractional CFO services, AI advisory, and custom-built
          business platforms to mid-sized companies across the United States.
        </p>

        <dl className="border border-[#D8D1C5] rounded-sm divide-y divide-[#D8D1C5] mb-12">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3.5">
              <dt className="text-sm font-bold text-[#111E2E]">{k}</dt>
              <dd className="sm:col-span-2 text-[15px] leading-relaxed text-[#2D3B4E]">{v}</dd>
            </div>
          ))}
        </dl>

        <section id="founder" className="scroll-mt-20 mb-12">
          <h2 className="font-editorial text-[28px] sm:text-3xl font-bold leading-tight text-[#111E2E] mb-1.5">
            {AUTHOR.name}
          </h2>
          <p className="text-sm font-bold text-[#9E6330] mb-4">{AUTHOR.title}, Perdura Capital</p>
          {COMPANY.bio.map((p) => (
            <p key={p} className="text-[17px] leading-[1.75] text-[#2D3B4E] mb-4">
              {p}
            </p>
          ))}
        </section>

        <section>
          <h2 className="font-editorial text-[28px] sm:text-3xl font-bold leading-tight text-[#111E2E] mb-5">
            What Perdura Capital does
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <li key={s.view}>
                <a
                  {...linkProps(onNavigateView, s.view)}
                  className="group block h-full border border-[#D8D1C5] hover:border-[#2A3B4C] rounded-sm p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A3B4C]"
                >
                  <span className="flex items-center justify-between font-editorial text-xl font-bold text-[#111E2E] mb-1.5">
                    {s.name}
                    <ArrowRight className="w-4 h-4 text-[#9E6330] transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-[#4A5568]">{s.text}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[15px] leading-relaxed text-[#2D3B4E] mt-6">
            Plain-English guides on these subjects are in{' '}
            <a
              {...linkProps(onNavigateView, 'resources')}
              className="font-semibold text-[#9E6330] hover:text-[#2A3B4C] underline underline-offset-2"
            >
              Resources
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
