import type { ActiveView } from './perduraData';

export const SITE_URL = 'https://www.perduracapital.com';

// Single source for page URLs and search metadata: used by App (navigation)
// and vite.config (per-page HTML, sitemap.xml, robots.txt).
export const ROUTES: Record<ActiveView, { path: string; title: string; description: string }> = {
  capital: {
    path: '/',
    title: 'Perdura Capital — Permanent Capital & Disciplined Stewardship',
    description:
      'Perdura Capital partners with exceptional owners to steward, strengthen, and compound enduring businesses alongside vendor-neutral AI Advisory and Perdura CFO financial intelligence.',
  },
  projects: {
    path: '/projects',
    title: 'Projects & Platforms — Perdura Capital',
    description:
      'Production portals, vertical ERPs, and AI systems engineered by Perdura across finance, private equity, real estate, logistics, and digital growth.',
  },
  ai: {
    path: '/ai-advisory',
    title: 'AI Advisory — Perdura Capital',
    description:
      'Vendor-neutral AI advisory for mid-market finance, operations, and service leaders: high-ROI workflows, governance, and bounded pilots in 30 to 90 days.',
  },
  cfo: {
    path: '/cfo-services',
    title: 'Fractional CFO Services — Perdura Capital',
    description:
      'Perdura CFO delivers executive financial intelligence and fractional CFO stewardship: real-time P&L visibility, scenario forecasts, and an AI-ready data foundation.',
  },
};

export const viewFromPath = (pathname: string): ActiveView => {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (Object.keys(ROUTES) as ActiveView[]).find((v) => ROUTES[v].path === path) ?? 'capital';
};
