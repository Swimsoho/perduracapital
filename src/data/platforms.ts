import type { PortfolioCategoryId } from './perduraData';

// One card per platform on the Platforms page. Only Perdura's own products carry
// a name; everything else is described by what it does, never by who it was built for.
export interface PlatformEntry {
  category: Exclude<PortfolioCategoryId, 'all'>;
  title: string;
  type: string;
  summary: string;
  // Perdura's own product: shown by name with a "Request Access" action.
  perdura?: boolean;
}

export const PLATFORM_CATALOG: PlatformEntry[] = [
  // CFO & Executive
  {
    category: 'finance-cfo',
    title: 'PerduraCFO',
    type: 'SaaS Platform',
    summary:
      'A CFO platform in plain English: live P&L, cash, ratios, and forecasts for owners who do not have a finance team.',
    perdura: true,
  },
  {
    category: 'finance-cfo',
    title: 'PerduraCEO',
    type: 'Executive Dashboard',
    summary:
      'One screen of CEO reporting across operating entities, built for the weekly decisions an owner actually makes.',
    perdura: true,
  },
  {
    category: 'finance-cfo',
    title: 'Tax Document & Bookkeeping Platform',
    type: 'Platform',
    summary:
      'Takes in tax documents and receipts, keeps the books categorized, and leaves the year tax-ready.',
  },
  {
    category: 'finance-cfo',
    title: 'Business Valuation Platform',
    type: 'Platform',
    summary: 'Values a business from its own financials and shows how the number moves under different scenarios.',
  },
  {
    category: 'finance-cfo',
    title: 'Intercompany Loan & Treasury Dashboard',
    type: 'Dashboard',
    summary: 'Tracks loans and balances between related entities so group treasury is visible in one place.',
  },
  {
    category: 'finance-cfo',
    title: 'Card Spend & Unused-Benefits Analysis',
    type: 'App',
    summary: 'Analyzes credit card spend and surfaces the card benefits a business is paying for but not using.',
  },
  {
    category: 'finance-cfo',
    title: 'Market Signal Desk',
    type: 'Platform',
    summary: 'Technical analysis and signal tracking for an investing desk.',
  },

  // PE, Lending & Deals
  {
    category: 'pe-underwriting',
    title: 'Perdura Intelligence',
    type: 'M&A Deal Platform',
    summary:
      'Our private equity platform: deal pipeline, deal analysis, underwriting, and deal structuring in one workbench.',
    perdura: true,
  },
  {
    category: 'pe-underwriting',
    title: 'Cash-Advance Lending ERP',
    type: 'ERP',
    summary: 'Runs a merchant cash advance lender\u2019s operations in one system.',
  },
  {
    category: 'pe-underwriting',
    title: 'Loan Underwriting Workbench',
    type: 'Platform',
    summary: 'Structured underwriting for loans and cash advances.',
  },
  {
    category: 'pe-underwriting',
    title: 'Lender Website & Lead Generator',
    type: 'Website',
    summary: 'A lender\u2019s public site paired with a lead engine that feeds its pipeline.',
  },
  {
    category: 'pe-underwriting',
    title: 'Family Office Lead Intelligence',
    type: 'Dashboard',
    summary: 'Identifies and tracks family office relationships and business leads.',
  },
  {
    category: 'pe-underwriting',
    title: 'Family Office Portal',
    type: 'Platform',
    summary: 'A private portal for a family office to see its holdings and activity.',
  },
  {
    category: 'pe-underwriting',
    title: 'Government Contract Finder',
    type: 'Platform',
    summary: 'Finds government contract opportunities and analyzes which ones are worth bidding.',
  },

  // Real Estate & Hospitality
  {
    category: 'real-estate',
    title: 'Distress Radar',
    type: 'Platform',
    summary: 'Finds and ranks distressed real estate opportunities.',
    perdura: true,
  },
  {
    category: 'real-estate',
    title: 'Property Management ERP',
    type: 'ERP',
    summary: 'Runs a property portfolio day to day: units, tenants, and an owner-level ledger.',
  },
  {
    category: 'real-estate',
    title: 'REIT Investor Website',
    type: 'Website',
    summary: 'A public presence for a real estate investment vehicle.',
  },
  {
    category: 'real-estate',
    title: 'Sale & Leaseback Search',
    type: 'Platform',
    summary: 'Searches for sale and leaseback opportunities that fit a buyer\u2019s criteria.',
  },
  {
    category: 'real-estate',
    title: 'Real Estate Deal Organizer',
    type: 'Website',
    summary: 'Keeps every real estate deal, document, and next step in one place.',
  },
  {
    category: 'real-estate',
    title: 'Hotel Integration Platform',
    type: 'Platform & Add-On',
    summary: 'A hotel-based integration that enhances the guest stay, with a VIP assistance add-on.',
  },
  {
    category: 'real-estate',
    title: 'VIP Travel ERP',
    type: 'ERP',
    summary: 'Runs a high-touch travel business: clients, itineraries, and bookings.',
  },
  {
    category: 'real-estate',
    title: 'Aircraft Rental Operations Platform',
    type: 'Platform',
    summary: 'Operations software for an aircraft rental business.',
  },
  {
    category: 'real-estate',
    title: 'Showroom Walkthrough Experience',
    type: 'Platform',
    summary: 'Lets a buyer walk a showroom online before they visit in person.',
  },
  {
    category: 'real-estate',
    title: '3D Architectural Plan Rendering',
    type: 'Platform',
    summary: 'Turns architectural plans into 3D renderings a client can understand at a glance.',
  },

  // Vertical ERPs & Logistics
  {
    category: 'operations-erp',
    title: 'Printing Company ERP',
    type: 'ERP',
    summary: 'Quotes, jobs, and production for a printing company in one system.',
  },
  {
    category: 'operations-erp',
    title: 'Cold-Room Quoting System',
    type: 'ERP',
    summary: 'Builds cold-room quotes from a customer\u2019s specifications.',
  },
  {
    category: 'operations-erp',
    title: 'Inventory Control for a Hair Business',
    type: 'ERP',
    summary: 'Tracks stock and sales for a hair business.',
  },
  {
    category: 'operations-erp',
    title: 'Insurance Broker Analysis Dashboard',
    type: 'Dashboard',
    summary: 'Gives an insurance brokerage a clear view of its book and performance.',
  },
  {
    category: 'operations-erp',
    title: 'Freight Operations Platform',
    type: 'ERP & Website',
    summary: 'Runs a freight business, from loads and carriers to the customer-facing site.',
  },
  {
    category: 'operations-erp',
    title: 'Car Leasing Platform & Admin Console',
    type: 'Platform',
    summary: 'A customer-facing car leasing platform with a back-office console to manage it.',
  },
  {
    category: 'operations-erp',
    title: 'Car Search Platform',
    type: 'ERP',
    summary: 'Finds vehicles that match a buyer\u2019s exact criteria.',
  },
  {
    category: 'operations-erp',
    title: 'Wholesale Price Finder',
    type: 'Website',
    summary: 'Identifies high-intent wholesale products priced above $1,000.',
  },
  {
    category: 'operations-erp',
    title: 'Jewelry Design App',
    type: 'App',
    summary: 'A design tool for a jewelry business.',
  },
  {
    category: 'operations-erp',
    title: 'Task & Day Management Platform',
    type: 'Platform',
    summary: 'Task and life management in one daily view.',
  },

  // Growth, SEO & AEO Video
  {
    category: 'growth-seo',
    title: 'B2C Business Platform & Website',
    type: 'Platform & Website',
    summary: 'A consumer-facing business platform and website, built and run as one system.',
  },
  {
    category: 'growth-seo',
    title: 'Retail Site SEO, Video & Resources',
    type: 'SEO Build-Out',
    summary: 'Search optimization, video, and a resource library added to an existing retail site.',
  },
  {
    category: 'growth-seo',
    title: 'Designer Portfolio Website',
    type: 'Website',
    summary: 'A portfolio site for an independent designer.',
  },
];

// Shown on the Platforms page and written into its static HTML at build time.
export const PLATFORM_FAQ: { q: string; a: string }[] = [
  {
    q: 'What kinds of platforms does Perdura Capital build?',
    a: 'Perdura Capital builds custom business platforms: CFO and executive dashboards, lending and underwriting systems, real estate and hospitality platforms, vertical ERPs for operating companies, and growth and SEO tools. More than 75 have been built for Perdura\u2019s own companies and for clients.',
  },
  {
    q: 'Can Perdura build a custom platform for my business?',
    a: 'Yes. Perdura builds platforms around the way a specific business runs, from a single dashboard to a full ERP. Start an inquiry from this page, describe the workflow you want fixed, and we will scope it with you.',
  },
  {
    q: 'Can I get access to a platform Perdura already runs?',
    a: 'Yes, for Perdura\u2019s own products. PerduraCFO, PerduraCEO, Perdura Intelligence, and Distress Radar are available by request. Choose Request Access on any of them to ask about terms.',
  },
  {
    q: 'Which industries has Perdura built platforms for?',
    a: 'Finance and accounting, private equity and lending, family offices, real estate and hospitality, travel and aviation, printing, freight, insurance, car leasing, and retail and consumer commerce.',
  },
  {
    q: 'Why are most platforms listed without a client name?',
    a: 'Client work is confidential. Platforms built for clients are described by what they do, never by who they were built for, and Perdura does not share a client\u2019s system or data.',
  },
];
