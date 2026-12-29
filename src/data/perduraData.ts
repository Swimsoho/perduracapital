export type ActiveView = 'home' | 'capital' | 'ai' | 'cfo' | 'projects' | 'resources' | 'about';

export type InquiryTrack =
  | 'founder-succession'
  | 'institutional-investor'
  | 'ai-advisory'
  | 'cfo-services';

export interface MandatePillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface BrandEntity {
  index: string;
  name: string;
  role: string;
  description: string;
  actionLabel?: string;
  targetView?: ActiveView;
  externalUrl?: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  tenureOrFocus: string;
  bio: string;
}

export const CORE_PHILOSOPHY_PILLARS: MandatePillar[] = [
  {
    index: '01',
    title: 'Permanent Ownership',
    subtitle: 'Multi-decade holding horizon',
    description:
      'We acquire companies to own them permanently. Free from fixed private equity fund timelines, we provide stability, continuity, and generational stewardship that founders and teams can trust.',
  },
  {
    index: '02',
    title: 'Patient Capital',
    subtitle: 'Long-term compounding over quick exits',
    description:
      'Our capital is structured for multi-decade compounding rather than financial engineering. We reinvest earnings into durable competitive advantages, talent, and modern infrastructure.',
  },
  {
    index: '03',
    title: 'Enduring Businesses',
    subtitle: 'Built to withstand economic cycles',
    description:
      'We focus on essential products and services with defensible market positions, loyal customer bases, and proven unit economics that remain relevant across decades—not market fads.',
  },
  {
    index: '04',
    title: 'Operational Discipline',
    subtitle: 'Modern data systems & AI-enabled rigor',
    description:
      'We honor the culture and relationships that built each company while introducing disciplined financial visibility, data governance, and pragmatic AI workflows where they create measurable value.',
  },
];

export const ACQUISITION_CRITERIA = [
  {
    index: '01',
    title: 'Essential Products or Services',
    detail:
      'Businesses delivering mission-critical goods or services with enduring demand independent of short-term trends.',
  },
  {
    index: '02',
    title: 'Defensible Market Position',
    detail:
      'Clear competitive moats, high customer retention, recurring or repeatable revenue, and proven operating margins.',
  },
  {
    index: '03',
    title: 'Quality Leadership & Culture',
    detail:
      'Experienced management teams and skilled employees committed to craftsmanship, integrity, and continuous improvement.',
  },
  {
    index: '04',
    title: 'Compounding Growth Potential',
    detail:
      'Clear avenues to expand market reach, upgrade financial and operational systems, and compound cash flow over decades.',
  },
];

export const FOUNDER_ALIGNMENT_POINTS = [
  {
    index: '01',
    title: 'Permanent Capital, Not a Flip',
    detail:
      'We never buy to dress up a business for a 3-to-5-year sale. Your company remains whole and stewarded for the long term.',
  },
  {
    index: '02',
    title: 'Legacy & Brand Preservation',
    detail:
      'We recognize that your business represents decades of personal reputation and sacrifice. We preserve your name, standards, and community standing.',
  },
  {
    index: '03',
    title: 'People-Centered Continuity',
    detail:
      'Our mandate is to strengthen existing teams and empower management—not disrupt operations or impose rigid corporate bureaucracy.',
  },
  {
    index: '04',
    title: 'Operators Alongside Founders',
    detail:
      'We bring hands-on operating support, Perdura CFO financial tooling, and AI enablement to help businesses reach their next plateau.',
  },
];

export const BRAND_ENTITIES: BrandEntity[] = [
  {
    index: '01',
    name: 'Perdura Group',
    role: 'Parent Holding Company',
    description:
      'Provides long-term strategic direction, permanent capital allocation, and institutional governance across the portfolio.',
  },
  {
    index: '02',
    name: 'Perdura Operating Partners',
    role: 'Operating Acquisitions & Stewardship',
    description:
      'Acquires and stewards essential mid-market operating businesses across industrial, commercial, and professional sectors.',
  },
  {
    index: '03',
    name: 'Perdura Real Estate',
    role: 'Complementary Real Assets',
    description:
      'Executes selective, off-market real estate acquisitions delivering durable cash flows and long-term appreciation.',
  },
  {
    index: '04',
    name: 'Perdura Technologies',
    role: 'Internal Enablement Platform',
    description:
      'Deploys unified data architecture, reporting automation, and governed operational systems across portfolio holdings.',
  },
  {
    index: '05',
    name: 'Perdura AI Advisory',
    role: 'Mid-Market AI Strategy & Pilots',
    description:
      'Vendor-neutral AI readiness, governance, and bounded workflow implementation turning AI interest into measurable ROI.',
    actionLabel: 'Explore AI Advisory',
    targetView: 'ai',
    externalUrl: 'https://app.perduracapital.ai/',
  },
  {
    index: '06',
    name: 'Perdura CFO',
    role: 'Financial Intelligence & Fractional CFO',
    description:
      'Automated real-time P&L, scenario modeling, unit profitability, and executive advisory building the financial foundation AI requires.',
    actionLabel: 'Explore CFO Services',
    targetView: 'cfo',
    externalUrl: 'https://www.perduracfo.com/',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    initials: 'CS',
    name: 'Craig Swimmer',
    role: 'Founder and CEO',
    tenureOrFocus: '30 Years · CFO, Advisor & Business Coach',
    bio: 'Leads Perdura Capital’s investment thesis, permanent capital stewardship, and founder partnerships. With 30 years as a CFO and advisor, including multiple private equity deals, Craig guides portfolio leaders and clients with institutional rigor and owner-aligned discipline.',
  },
  {
    initials: 'SJ',
    name: 'Sarah Johnson',
    role: 'Senior Advisor, Real Estate',
    tenureOrFocus: 'Real Assets · Off-Market Acquisitions',
    bio: 'Specializes in strategic real estate underwriting, capital preservation, and off-market property acquisitions that complement Perdura’s operating company portfolio.',
  },
  {
    initials: 'MC',
    name: 'Michael Chen',
    role: 'Director of Investor Relations',
    tenureOrFocus: 'Capital Partnerships · Advisory Solutions',
    bio: 'Leads institutional partner communications and consulting alignment, translating market analysis and operational reporting into transparent long-term outcomes.',
  },
  {
    initials: 'EW',
    name: 'Emily White',
    role: 'Director of Acquisitions',
    tenureOrFocus: 'Founder Transitions · Diligence & Onboarding',
    bio: 'Oversees confidential acquisition sourcing, founder outreach, and post-close cultural integration—ensuring seamless transitions built on mutual respect.',
  },
];

export const AI_BARRIERS = [
  {
    index: '01',
    title: 'Unclear Starting Point',
    detail: 'Which workflow delivers immediate ROI first? Which platform fits? Which operational risks are acceptable?',
  },
  {
    index: '02',
    title: 'Data Foundations Gap',
    detail: 'Financial reporting, SOP documents, and core ERP/CRM records are fragmented and not yet AI-ready.',
  },
  {
    index: '03',
    title: 'Governance Uncertainty',
    detail: 'Role-based access, approval routing, audit logging, and vendor data-handling policies remain unresolved.',
  },
  {
    index: '04',
    title: 'Adoption Risk',
    detail: 'Frontline managers and operators must trust the workflow—otherwise even a technically sound pilot dies quietly.',
  },
];

export const AI_COMMITMENTS = [
  {
    index: '01',
    title: 'Business Outcomes, Not Experiments',
    detail:
      'Every engagement is scoped around a measurable operational result—faster reporting, lower manual workload, higher service velocity—never an open-ended technology demo.',
  },
  {
    index: '02',
    title: 'Vendor-Neutral Platform Advice',
    detail:
      'Independent of Microsoft, Google, or any single model vendor. Architecture recommendations follow your data, workflows, and existing software stack.',
  },
  {
    index: '03',
    title: 'Governance as a Deliverable',
    detail:
      'Access controls, human approval routing, audit logging, and security policies are engineered into every pilot before rollout—never bolted on afterward.',
  },
  {
    index: '04',
    title: 'Adoption Planned In, Not Hoped For',
    detail:
      'Structured training, change management, and human-in-the-loop review accompany every deployment so teams trust and retain the new workflow.',
  },
];

export const AI_OUTCOMES = [
  {
    metric: '40–60%',
    label: 'Cycle-Time Reduction',
    context: 'On document-heavy back-office workflows following pilot go-live.',
  },
  {
    metric: '30–50%',
    label: 'Faster Management Reporting',
    context: 'Automated draft commentary and variance analysis with human review.',
  },
  {
    metric: '2–3×',
    label: 'Service Response Speed',
    context: 'Agent-assist and intelligent triage on repetitive customer inquiries.',
  },
  {
    metric: '30–90d',
    label: 'Time to First Result',
    context: 'From engagement kickoff to first measurable production pilot outcome.',
  },
];

export const AI_FUNCTIONAL_VALUE = [
  {
    id: 'finance',
    name: 'Finance',
    headline: 'Accelerate close cycles and executive commentary without sacrificing auditability.',
    workflows: [
      'Monthly board & management reporting commentary',
      'Automated P&L variance analysis with source citations',
      'AP invoice coding, exception detection, and routing',
      'AR collections prioritization and cash-flow risk alerts',
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    headline: 'Eliminate bottlenecks across standard operating procedures and exception queues.',
    workflows: [
      'Natural-language SOP and field-manual assistants',
      'Internal ticket and work-order triage',
      'Supply chain and vendor exception routing',
      'Multi-step approval acceleration with audit trails',
    ],
  },
  {
    id: 'sales',
    name: 'Sales & Commercial',
    headline: 'Keep commercial teams focused on relationships while CRM hygiene runs automatically.',
    workflows: [
      'Structured discovery call summaries and action logs',
      'Account-specific follow-up drafting',
      'RFP and technical proposal assembly support',
      'Automated CRM enrichment and pipeline hygiene',
    ],
  },
  {
    id: 'service',
    name: 'Customer Service',
    headline: 'Resolve routine inquiries faster while routing complex issues to specialists.',
    workflows: [
      'Real-time agent-assist response drafting',
      'Inbound case classification and urgency triage',
      'Knowledge-base-grounded technical troubleshooting',
      'Post-interaction quality assurance summarization',
    ],
  },
];

export const AI_MODULAR_OFFERS = [
  {
    index: '01',
    title: 'AI Readiness Assessment',
    detail:
      'Structured audit of business goals, workflows, systems, data quality, and governance controls to determine where AI can be deployed safely.',
  },
  {
    index: '02',
    title: 'Use-Case Discovery & ROI Map',
    detail:
      'Opportunities ranked objectively by financial impact, technical feasibility, and risk—producing a decision-ready implementation sequence.',
  },
  {
    index: '03',
    title: 'Pilot Build & Implementation',
    detail:
      'One bounded workflow engineered and deployed end-to-end with defined scope, human oversight, controls, and baseline success metrics.',
  },
  {
    index: '04',
    title: 'Governance & Security Advisory',
    detail:
      'Enterprise AI usage policy, role-based access, vendor data boundaries, review requirements, and monitoring established prior to scale.',
  },
  {
    index: '05',
    title: 'Adoption & Training',
    detail:
      'Role-specific enablement for executives, department managers, and frontline operators so workflows are adopted consistently.',
  },
  {
    index: '06',
    title: 'Managed Advisory Retainer',
    detail:
      'Ongoing model and workflow optimization, adjacent use-case expansion, and governance maintenance after initial pilot ROI is proven.',
  },
];

export const AI_STAGES = [
  {
    stage: '01 · Assess',
    duration: '2–3 Weeks',
    description: 'Stakeholder interviews, ERP/CRM systems review, data readiness audit, and governance scoring.',
  },
  {
    stage: '02 · Prioritize',
    duration: '1–2 Weeks',
    description: 'Rank candidate workflows by quantified ROI, feasibility, and operational risk. Select one pilot.',
  },
  {
    stage: '03 · Pilot',
    duration: '4–8 Weeks',
    description: 'Ship one bounded production workflow with human-in-the-loop oversight, logging, and clear KPIs.',
  },
  {
    stage: '04 · Scale',
    duration: 'Ongoing',
    description: 'Expand to adjacent functional workflows only after adoption and financial outcomes are verified.',
  },
];

export const AI_ENGAGEMENT_OPTIONS = [
  {
    title: 'Executive Briefing',
    meta: '60 Minutes · Complimentary',
    description:
      'A focused working session with your leadership team. We walk through the readiness framework, evaluate your top three candidate workflows, and leave you with a prioritized pilot shortlist.',
    ctaLabel: 'Request Briefing',
  },
  {
    title: 'Readiness Assessment',
    meta: '3–4 Weeks · Fixed Fee',
    description:
      'Comprehensive evaluation of strategy, systems, data, governance, and functional workflows. Delivers a quantified readiness scorecard and ranked ROI roadmap.',
    ctaLabel: 'Scope Assessment',
  },
  {
    title: 'Pilot Build',
    meta: '4–10 Weeks · Fixed Scope',
    description:
      'One bounded workflow shipped into production with security controls, human oversight, team training, and a formal 30-day post-launch outcome review.',
    ctaLabel: 'Apply for Pilot',
  },
];

export type PortfolioCategoryId =
  | 'all'
  | 'finance-cfo'
  | 'pe-underwriting'
  | 'real-estate'
  | 'operations-erp'
  | 'growth-seo';

export interface PortfolioBuildArchetype {
  id: string;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  systemType: string;
  outcome: string;
  replaces: string;
}

export const AI_PORTFOLIO_CATEGORIES: { id: PortfolioCategoryId; label: string }[] = [
  { id: 'all', label: 'All Systems (75+ Built)' },
  { id: 'finance-cfo', label: 'CFO & Executive' },
  { id: 'pe-underwriting', label: 'PE, Lending & Deals' },
  { id: 'real-estate', label: 'Real Estate & Hospitality' },
  { id: 'operations-erp', label: 'Vertical ERPs & Logistics' },
  { id: 'growth-seo', label: 'Growth, SEO & AEO Video' },
];

export const AI_PORTFOLIO_BUILDS: PortfolioBuildArchetype[] = [
  {
    id: 'ceo-cfo-cockpit',
    category: 'finance-cfo',
    categoryLabel: 'CFO & Executive',
    title: 'CEO & CFO Financial Command Centers',
    systemType: 'SaaS Platform · Live GL Sync',
    outcome:
      'Real-time P&L, cash runway, margin variance alerts, and board-ready executive commentary across operating entities.',
    replaces: 'Fragmented BI tools, manual Excel rollups, and $2k–$5k/mo reporting retainers',
  },
  {
    id: 'tax-spend-ledger',
    category: 'finance-cfo',
    categoryLabel: 'CFO & Executive',
    title: 'Automated Tax, Bookkeeping & Spend Intelligence',
    systemType: 'Document AI · Audit Ledger',
    outcome:
      'Automated invoice/receipt ingestion, corporate card spend anomaly tracking, and tax-ready categorization.',
    replaces: 'Manual bookkeeping hours and standalone expense-auditing subscriptions',
  },
  {
    id: 'valuation-engine',
    category: 'finance-cfo',
    categoryLabel: 'CFO & Executive',
    title: 'Enterprise Valuation & Scenario Workbench',
    systemType: 'Financial Modeling · Forecast AI',
    outcome:
      'Dynamic multi-year DCF, sensitivity stress-testing, and capital allocation modeling built directly on operating actuals.',
    replaces: 'Static valuation spreadsheets and external advisory modeling fees',
  },
  {
    id: 'pe-deal-workbench',
    category: 'pe-underwriting',
    categoryLabel: 'PE, Lending & Deals',
    title: 'M&A Deal Workbench & PE Intelligence Portals',
    systemType: 'Deal Pipeline · Diligence AI',
    outcome:
      'Centralized acquisition sourcing, automated CIM/financial extraction, and investment committee underwriting memos.',
    replaces: 'High-seat-cost deal CRMs and disconnected diligence data rooms',
  },
  {
    id: 'credit-underwriting',
    category: 'pe-underwriting',
    categoryLabel: 'PE, Lending & Deals',
    title: 'Commercial Lending & Cash-Advance Underwriting',
    systemType: 'Risk Scoring · Origination ERP',
    outcome:
      'Automated bank-statement parsing, risk underwriting queues, and multi-party funding portals with instant deal structuring.',
    replaces: 'Legacy underwriting SaaS licenses and manual analyst review bottlenecks',
  },
  {
    id: 'gov-contracts-family',
    category: 'pe-underwriting',
    categoryLabel: 'PE, Lending & Deals',
    title: 'Government Contract Discovery & Family Office Portals',
    systemType: 'Opportunity AI · Private Portal',
    outcome:
      'Automated RFP/contract opportunity matching alongside private family-office lead flow and asset oversight.',
    replaces: 'Paid procurement alert feeds and generic investor portal subscriptions',
  },
  {
    id: 'reit-distressed-re',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Hospitality',
    title: 'Property Management, REIT & Distressed Asset Scanners',
    systemType: 'Asset Discovery · Portfolio Ops',
    outcome:
      'Off-market distressed real estate & sale-leaseback sourcing paired with tenant, yield, and facility operations.',
    replaces: 'Expensive commercial property databases and separate PM software stacks',
  },
  {
    id: 'hospitality-vip',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Hospitality',
    title: 'Hospitality Enhancement & VIP Concierge Platforms',
    systemType: 'Guest Portal · Service Add-Ons',
    outcome:
      'Automated guest upsell portals, VIP itinerary orchestration, and service-tier fulfillment built for hotels and travel.',
    replaces: 'Per-room hospitality SaaS add-ons taking recurring revenue cuts',
  },
  {
    id: 'showroom-arch-plans',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Hospitality',
    title: 'Interactive Showroom Walkthroughs & Plan Renderers',
    systemType: 'Visual Experience · Quoting Aid',
    outcome:
      'Interactive digital showroom walkthroughs and architectural plan visualization that accelerate buyer decisions.',
    replaces: 'Static PDF brochures and slow third-party rendering agencies',
  },
  {
    id: 'vertical-erps',
    category: 'operations-erp',
    categoryLabel: 'Vertical ERPs & Logistics',
    title: 'Custom Vertical ERPs & Quoting Engines',
    systemType: 'Manufacturing · Cold Room · Print · Aviation',
    outcome:
      'End-to-end job costing, custom engineering/cold-room quoting, fleet leasing consoles, and specialized inventory control.',
    replaces: 'Bloated multi-module legacy ERPs and error-prone quoting spreadsheets',
  },
  {
    id: 'freight-supply-b2b',
    category: 'operations-erp',
    categoryLabel: 'Vertical ERPs & Logistics',
    title: 'Freight Dispatch & Commerce Platforms',
    systemType: 'Logistics · Building Supply Direct',
    outcome:
      'Live freight routing, wholesale high-intent product sourcing, and consumer commerce ordering workflows.',
    replaces: 'Brokerage dispatch software and fragmented vendor ordering portals',
  },
  {
    id: 'insurance-broker-desk',
    category: 'operations-erp',
    categoryLabel: 'Vertical ERPs & Logistics',
    title: 'Insurance Analytics & Operational Command Centers',
    systemType: 'Broker Intelligence · Task AI',
    outcome:
      'Policy & carrier performance dashboards, credit/claims exception routing, and unified daily operator task boards.',
    replaces: 'Manual carrier spreadsheets and disconnected workflow ticketing tools',
  },
  {
    id: 'seo-aeo-video',
    category: 'growth-seo',
    categoryLabel: 'Growth, SEO & AEO Video',
    title: 'Websites, Technical SEO & AEO Video Accelerators',
    systemType: 'Web Engineering · Search & Answer Engine',
    outcome:
      'Conversion-engineered corporate websites, structured schema SEO, and targeted video libraries built to rank in AI Answer Engines.',
    replaces: 'Monthly $3k–$7k SEO/web agencies that deliver reports instead of assets',
  },
  {
    id: 'lead-gen-signals',
    category: 'growth-seo',
    categoryLabel: 'Growth, SEO & AEO Video',
    title: 'Automated Lead Engines & Market Signal Desks',
    systemType: 'Demand AI · Trading & Price Bots',
    outcome:
      'High-intent wholesale price finders, outbound lead enrichment pipelines, and real-time market intelligence bots.',
    replaces: 'Multiple B2B data-enrichment seat licenses and manual prospecting lists',
  },
];

export interface EngagementPricingModel {
  id: 'monthly-retainer' | 'project-specific';
  badge: string;
  name: string;
  pricingLabel: string;
  tagline: string;
  idealFor: string;
  deliverables: string[];
  ctaLabel: string;
}

export const AI_PRICING_MODELS: EngagementPricingModel[] = [
  {
    id: 'monthly-retainer',
    badge: 'All-Inclusive Partnership',
    name: 'Flat Monthly Fee — All AI & Operations Needs',
    pricingLabel: 'Flat Monthly Fee · Contact to Discuss',
    tagline:
      'One predictable monthly partnership combining CFO financial rigor, operations streamlining, custom automation, and growth engineering—designed to pay for itself by replacing software bloat and outside retainers.',
    idealFor: 'Ideal for companies streamlining multiple workflows, reporting, and SaaS spend',
    deliverables: [
      'Continuous workflow audits, custom AI agents & internal portals',
      'CFO-grade financial visibility, reporting automation & KPI control',
      'Website development, technical SEO & AEO-accelerating video assets',
      'Systematic replacement of redundant per-seat SaaS & external agencies',
    ],
    ctaLabel: 'Discuss Flat Monthly Fee',
  },
  {
    id: 'project-specific',
    badge: 'Scoped Delivery',
    name: 'Project-Specific Builds & Custom Portals',
    pricingLabel: 'Project-Specific Scope · Contact to Discuss',
    tagline:
      'Targeted, fixed-scope delivery when you need a specific custom portal, vertical ERP, underwriting workbench, or bounded 30–90 day AI workflow built cleanly and handed to your team.',
    idealFor: 'Ideal for standalone portals, M&A/underwriting tools, or focused pilots',
    deliverables: [
      'Custom client portals, vertical ERPs, quoting engines & dashboards',
      'Bounded 30–90 day AI pilot engineered with governance & audit trails',
      'Website rebuilds, interactive showroom/plan tools & SEO/AEO rollouts',
      'Full code & workflow ownership without ongoing per-user seat fees',
    ],
    ctaLabel: 'Discuss Project Scope',
  },
];

export const AI_REPLACEMENT_MATRIX = [
  {
    legacyCost: 'Disconnected BI, reporting & dashboard subscriptions ($1,500–$4,000/mo)',
    perduraSolution: 'Owned CFO & CEO financial portals synced directly to your general ledger',
  },
  {
    legacyCost: 'External web, SEO & content agency retainers ($2,500–$6,000/mo)',
    perduraSolution: 'High-converting web builds, technical SEO & AEO-accelerating video libraries',
  },
  {
    legacyCost: 'Per-seat quoting, intake, dispatch & workflow SaaS bloat ($1,500–$4,500/mo)',
    perduraSolution: 'Tailored internal portals & vertical ERPs with zero per-user licensing fees',
  },
  {
    legacyCost: 'Manual close cycles, spreadsheet reconciliations & slow quoting (30–80 hrs/wk)',
    perduraSolution: 'Governed AI workflows & CFO-grade operational controls that pay for themselves',
  },
];


export const CFO_CAPABILITIES = [
  {
    index: '01',
    title: 'Automated Financial Dashboards & Real-Time P&L',
    detail:
      'Direct one-click synchronization with QuickBooks, Xero, Stripe, and commercial banking—eliminating manual CSV exports and month-end visibility lags.',
  },
  {
    index: '02',
    title: 'Ratio Analysis & Sector Benchmarking',
    detail:
      'Continuous tracking of liquidity, working capital turns, gross margin stability, and leverage ratios benchmarked against industry peers.',
  },
  {
    index: '03',
    title: 'Customer & Unit Profitability Attribution',
    detail:
      'Granular margin analysis across customer cohorts, service lines, and contracts to reveal which revenue streams truly compound net profit.',
  },
  {
    index: '04',
    title: 'Forecast Modeling & Scenario Planning',
    detail:
      'Dynamic 13-week cash flow and multi-year operating models allowing leadership to stress-test hiring, capex, and pricing decisions before committing capital.',
  },
  {
    index: '05',
    title: 'AI Financial Copilot & Exception Alerts',
    detail:
      'Translates raw general ledger movements into plain-English daily executive briefings and flags margin drift, receivables aging, or spend anomalies.',
  },
  {
    index: '06',
    title: 'Clean Data Foundation for Enterprise AI',
    detail:
      'Establishes the chart-of-accounts discipline, structured reporting cadence, and financial governance required before deploying broader operational AI.',
  },
];

export interface CfoScenarioData {
  id: 'base' | 'growth' | 'conservative';
  label: string;
  revenue: string;
  grossMargin: string;
  ebitda: string;
  cashRunway: string;
  dsoDays: string;
  copilotBrief: string;
  lines: {
    account: string;
    actual: string;
    plan: string;
    variance: string;
    status: 'Favorable' | 'On Plan' | 'Watch';
  }[];
}

export const CFO_SCENARIOS: CfoScenarioData[] = [
  {
    id: 'base',
    label: 'Operating Base Case',
    revenue: '$24.8M',
    grossMargin: '44.2%',
    ebitda: '$4.1M',
    cashRunway: '28 Months',
    dsoDays: '34 Days',
    copilotBrief:
      'Gross margin expanded +140 bps YoY following automated AP coding and mid-tier pricing adjustments. Two enterprise accounts represent 18% of overdue AR >45 days; automated collections outreach is recommended.',
    lines: [
      { account: 'Operating Revenue', actual: '$2,140,000', plan: '$2,080,000', variance: '+2.9%', status: 'Favorable' },
      { account: 'Direct Cost of Services', actual: '$1,194,120', plan: '$1,185,600', variance: '-0.7%', status: 'On Plan' },
      { account: 'Gross Profit', actual: '$945,880', plan: '$894,400', variance: '+5.8%', status: 'Favorable' },
      { account: 'G&A and Operating Overhead', actual: '$584,200', plan: '$565,000', variance: '-3.4%', status: 'Watch' },
      { account: 'Operating EBITDA', actual: '$361,680', plan: '$329,400', variance: '+9.8%', status: 'Favorable' },
    ],
  },
  {
    id: 'growth',
    label: 'Expansion + AI Pilot',
    revenue: '$29.4M',
    grossMargin: '47.6%',
    ebitda: '$5.6M',
    cashRunway: '34 Months',
    dsoDays: '29 Days',
    copilotBrief:
      'Incorporates a 45% cycle-time reduction in quote-to-cash and back-office document processing. Operating leverage lifts EBITDA margin by +250 bps while reducing working capital tied in receivables.',
    lines: [
      { account: 'Operating Revenue', actual: '$2,450,000', plan: '$2,320,000', variance: '+5.6%', status: 'Favorable' },
      { account: 'Direct Cost of Services', actual: '$1,283,800', plan: '$1,276,000', variance: '-0.6%', status: 'On Plan' },
      { account: 'Gross Profit', actual: '$1,166,200', plan: '$1,044,000', variance: '+11.7%', status: 'Favorable' },
      { account: 'G&A and Operating Overhead', actual: '$698,000', plan: '$695,000', variance: '-0.4%', status: 'On Plan' },
      { account: 'Operating EBITDA', actual: '$468,200', plan: '$349,000', variance: '+34.2%', status: 'Favorable' },
    ],
  },
  {
    id: 'conservative',
    label: 'Downside Stress Test',
    revenue: '$21.2M',
    grossMargin: '41.5%',
    ebitda: '$2.8M',
    cashRunway: '22 Months',
    dsoDays: '42 Days',
    copilotBrief:
      'Models a -15% volume contraction and +8 day customer payment extension. Discretionary capex deferral preserves 22 months of liquidity and keeps debt-service coverage above 2.4×.',
    lines: [
      { account: 'Operating Revenue', actual: '$1,765,000', plan: '$1,900,000', variance: '-7.1%', status: 'Watch' },
      { account: 'Direct Cost of Services', actual: '$1,032,525', plan: '$1,083,000', variance: '+4.7%', status: 'Favorable' },
      { account: 'Gross Profit', actual: '$732,475', plan: '$817,000', variance: '-10.3%', status: 'Watch' },
      { account: 'G&A and Operating Overhead', actual: '$498,000', plan: '$515,000', variance: '+3.3%', status: 'Favorable' },
      { account: 'Operating EBITDA', actual: '$234,475', plan: '$302,000', variance: '-22.4%', status: 'Watch' },
    ],
  },
];

export interface CapitalFocusArea {
  index: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  accentColor: string;
  inquiryTrack: InquiryTrack;
  targetView?: ActiveView;
  // Set on the three capital disciplines: anchor id and long-form copy for the Capital page.
  slug?: string;
  detail?: string;
  focus?: string[];
}

export const CAPITAL_FOCUS_AREAS: CapitalFocusArea[] = [
  {
    index: '01',
    title: 'Equity Investments',
    subtitle: 'Control & Long-Term Operating Stakes',
    image: '/src/assets/images/operating_craft_facility_1796239488177.jpg',
    imageAlt: 'Modern industrial manufacturing and engineering operations',
    summary:
      'Permanent majority and strategic minority equity investments in essential mid-market companies with durable cash flows and resilient customer bases.',
    highlights: ['Multi-decade hold horizon', 'Founder & management alignment'],
    accentColor: '#2A3B4C',
    inquiryTrack: 'founder-succession',
    slug: 'equity',
    detail:
      'We take permanent majority and strategic minority positions in essential mid-market operating companies: businesses with durable cash flows, loyal customers, and defensible market positions. Free from fixed fund timelines, we hold for decades, keep management in place, and reinvest earnings into talent, systems, and competitive advantage.',
    focus: [
      'Founder succession and ownership transitions',
      'Majority control or strategic minority stakes',
      'Industrial, commercial, and professional-sector operators',
      'No forced exit timeline',
    ],
  },
  {
    index: '02',
    title: 'Real Estate',
    subtitle: 'Direct & Off-Market Real Assets',
    image: '/src/assets/images/real_assets_commercial_1796239488311.jpg',
    imageAlt: 'Institutional limestone and glass commercial real estate atrium',
    summary:
      'Selective acquisitions of income-producing commercial, industrial, and operating-partner real estate engineered for steady yield and asset preservation.',
    highlights: ['Off-market asset sourcing', 'Inflation-resilient cash flow'],
    accentColor: '#1B4D45',
    inquiryTrack: 'institutional-investor',
    slug: 'real-estate',
    detail:
      'Through Perdura Real Estate we acquire income-producing commercial, industrial, and operating-partner properties, sourced selectively and largely off-market. Each asset is underwritten for steady yield, capital preservation, and long-term appreciation, and complements our operating company portfolio.',
    focus: [
      'Off-market, relationship-sourced acquisitions',
      'Commercial, industrial, and operating-partner properties',
      'Underwritten for yield and capital preservation',
      'Long-term hold with inflation-resilient cash flow',
    ],
  },
  {
    index: '03',
    title: 'Lending & Banking',
    subtitle: 'Structured Credit & Capital Solutions',
    image: '/src/assets/images/hero_architecture_monolith_1796239487732.jpg',
    imageAlt: 'Institutional stone and bronze headquarters architecture',
    summary:
      'Business financing for owners and operators: SBA loans, lines of credit, term and bridge loans, private credit, and help when a loan is in default.',
    highlights: ['SBA loans & lines of credit', 'Help with loan defaults'],
    accentColor: '#9E6330',
    inquiryTrack: 'institutional-investor',
    slug: 'lending',
    detail:
      'We help business owners get the financing that fits the business: SBA loans, lines of credit, term loans, and general business financing, arranged through an institutional banking network. For larger or more complex needs we provide tailored private credit, including senior and subordinated debt and bridge facilities. When a loan is already in default, we help owners work it out with the lender through restructuring, refinancing, or a negotiated resolution.',
    focus: [
      'SBA loans, including 7(a) and 504',
      'Business lines of credit',
      'Term loans, equipment, and working capital financing',
      'Help with loan defaults, workouts, and refinancing',
      'Bridge facilities',
      'Senior and subordinated private credit',
    ],
  },
  {
    index: '04',
    title: 'Business Advisory',
    subtitle: 'Financial Strategy, CFO & AI Execution',
    image: '/src/assets/images/executive_boardroom_advisory_1796239488517.jpg',
    imageAlt: 'Executive strategy boardroom overlooking dusk skyline',
    summary:
      'Hands-on executive counsel integrating capital allocation, Perdura CFO real-time financial intelligence, and governed AI workflow modernization.',
    highlights: ['Perdura CFO & AI integration', 'Operational margin expansion'],
    accentColor: '#255387',
    inquiryTrack: 'cfo-services',
    targetView: 'cfo',
  },
];

