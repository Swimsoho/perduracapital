import { ARTICLES, type Article } from './articles';
import type { ActiveView } from './perduraData';

export const SITE_URL = 'https://www.perduracapital.com';

// Single source for page URLs and search metadata: used by App (navigation)
// and vite.config (per-page HTML, sitemap.xml, robots.txt).
export const ROUTES: Record<ActiveView, { path: string; title: string; description: string }> = {
  home: {
    path: '/',
    title: 'Perdura Capital | Permanent Capital, AI Advisory & CFO',
    description:
      'Perdura Capital partners with owners to steward and compound enduring businesses, with vendor-neutral AI Advisory and fractional CFO services.',
  },
  capital: {
    path: '/capital',
    title: 'Capital: Equity, Real Estate & Lending — Perdura Capital',
    description:
      'Perdura Capital deploys permanent, owner-aligned capital through equity in mid-market businesses, income-producing real estate, and structured lending.',
  },
  equity: {
    path: '/capital/equity',
    title: 'Long-Term Equity Partner for Business Owners | Perdura',
    description:
      'Perdura Capital invests like a partner, not a private equity fund: no fund start or end date, long-term sustainable businesses, and owners who keep building wealth.',
  },
  realEstate: {
    path: '/capital/real-estate',
    title: 'Real Estate: Off-Market Deals, Lending & Co-GP | Perdura',
    description:
      'Perdura Capital invests across all areas of real estate: off-market deals, lending, co-GP partnerships, development, and deal analysis. 80 years of combined experience.',
  },
  lending: {
    path: '/capital/lending',
    title: 'SBA Loans, Lines of Credit & Business Financing | Perdura',
    description:
      'Perdura Capital negotiates with banks for business owners: SBA 7(a) and 504 loans, lines of credit, business financing, and help resolving loan defaults.',
  },
  projects: {
    path: '/projects',
    title: 'Custom Business Platforms & ERPs We Build — Perdura Capital',
    description:
      '75+ custom business platforms, ERPs, and dashboards built by Perdura Capital across finance, lending, real estate, and logistics. Hire us to build yours.',
  },
  ai: {
    path: '/ai-advisory',
    title: 'AI Advisory for Mid-Market Companies — Perdura Capital',
    description:
      'Vendor-neutral AI advisory for mid-market finance, operations, and service leaders: high-ROI workflows, governance, and bounded pilots in 30 to 90 days.',
  },
  cfo: {
    path: '/cfo-services',
    title: 'Fractional CFO Services for Growing Companies | Perdura',
    description:
      'Perdura CFO delivers fractional CFO stewardship: real-time P&L visibility, scenario forecasts, and an AI-ready data foundation.',
  },
  about: {
    path: '/about',
    title: 'About Perdura Capital — Founder, Location & Services',
    description:
      'Perdura Capital is a New York firm founded in 2025 by Craig Swimmer. It provides long-term capital, fractional CFO services, AI advisory, and custom platforms.',
  },
  resources: {
    path: '/resources',
    title: 'Guides on Capital, Real Estate, Lending & AI | Perdura',
    description:
      'Plain-English guides and short videos on permanent capital, founder succession, commercial real estate, private credit, valuation, AI, and CFO services.',
  },
};

// Every article is its own page under /resources/<slug>.
export const articlePath = (a: Article) => `${ROUTES.resources.path}/${a.slug}`;
// Search results cut titles near 60 characters, so long article headlines get a short tab title.
const ARTICLE_TITLES: Record<string, string> = {
  'what-is-permanent-capital': 'What Is Permanent Capital? vs. Private Equity | Perdura',
  'selling-your-business-to-a-long-term-owner': 'Selling Your Business to a Long-Term Owner | Perdura',
  'off-market-commercial-real-estate': 'Off-Market Commercial Real Estate Explained | Perdura',
  'private-credit-for-mid-market-businesses': 'Private Credit for Mid-Market Businesses | Perdura',
  'where-to-start-with-ai-in-a-mid-market-company': 'Where to Start With AI in a Mid-Market Company | Perdura',
  'what-a-fractional-cfo-does': 'What a Fractional CFO Does and When You Need One | Perdura',
  'how-mid-market-business-valuation-works': 'How Mid-Market Business Valuation Works | Perdura',
  'operational-discipline-in-long-term-ownership': 'Operational Discipline in Long-Term Ownership | Perdura',
  'how-much-does-a-fractional-cfo-cost': 'How Much Does a Fractional CFO Cost in 2026? | Perdura',
  'permanent-capital-vs-private-equity-vs-family-office': 'Permanent Capital vs Private Equity vs Family Office',
  'custom-platform-vs-off-the-shelf-software': 'Custom Platform vs Off-the-Shelf Software | Perdura',
  'how-much-does-ai-consulting-cost': 'How Much Does AI Consulting Cost? | Perdura Capital',
};
export const articleTitle = (a: Article) => ARTICLE_TITLES[a.slug] ?? `${a.title} — Perdura Capital`;

const trim = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const articleFromPath = (pathname: string): Article | undefined =>
  ARTICLES.find((a) => articlePath(a) === trim(pathname));

export const viewFromPath = (pathname: string): ActiveView => {
  const path = trim(pathname);
  if (path.startsWith(ROUTES.resources.path + '/')) return 'resources';
  return (Object.keys(ROUTES) as ActiveView[]).find((v) => ROUTES[v].path === path) ?? 'home';
};

// Props for a real <a href> that navigates in-app: crawlers and "open in new tab" get the URL.
export const linkProps = (
  nav: (view: ActiveView, sectionId?: string) => void,
  view: ActiveView,
  sectionId?: string,
) => ({
  href: ROUTES[view].path + (sectionId ? `#${sectionId}` : ''),
  onClick: (e: { preventDefault(): void; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean }) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    nav(view, sectionId);
  },
});
