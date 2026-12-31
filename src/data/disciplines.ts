// Long-form copy for the Equity and Real Estate pages. Plain data (no React) so
// vite.config can also write the questions into each page's structured data.
import type { InquiryTrack } from './perduraData';

// ISO date both pages were last reviewed: shown under the introduction and in structured data.
export const DISCIPLINES_UPDATED = '2026-12-29';

export interface Discipline {
  accent: string;
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  logo?: string;
  logoAlt?: string;
  facts: [string, string][];
  quote: string;
  // A section renders its paragraphs, then the list, the table, the cards, and the note.
  sections: {
    label: string;
    heading: string;
    paragraphs?: string[];
    list?: string[];
    table?: { head: string[]; rows: string[][] };
    cards?: { title: string; text: string }[];
    note?: string;
  }[];
  faq: { q: string; a: string }[];
  // Slugs of Resources articles to link at the foot of the page.
  guides: string[];
  inquiryTrack: InquiryTrack;
  inquiryNote: string;
  cta: string;
}

export const EQUITY: Discipline = {
  accent: '#2A3B4C',
  eyebrow: 'Perdura Capital · Equity',
  h1: 'We Invest Like a Partner, Not Like a Fund.',
  lead:
    'Perdura Capital invests in established businesses as a long-term partner, not as a private equity fund. Our capital has no fund start date and no end date, so nothing forces a sale. We back sustainable companies, help them grow through scale and complementary acquisitions, and want the owners who built them to keep building wealth for the long term.',
  image: '/src/assets/images/operating_craft_facility_1796239488177.jpg',
  imageAlt: 'Modern industrial manufacturing and engineering operations',
  facts: [
    ['No fund clock', 'No start date, no end date, no forced sale'],
    ['Partner', 'Alongside owners and management'],
    ['Long term', 'Sustainable businesses, held patiently'],
    ['Nationwide', 'Owners across the United States'],
  ],
  quote: 'No fund clock. No forced exit. Only the time a good business needs.',
  sections: [
    {
      label: 'A Partner, Not a Fund',
      heading: 'Most investors arrive with a clock already running. We do not.',
      paragraphs: [
        'A traditional private equity fund raises money for a set number of years and has to hand that money back on schedule. However good the intentions, the business is eventually sold because the fund’s calendar says so, not because it is the right moment for the company, its people or its customers.',
        'Perdura works differently. We invest without a fund start date or an end date. No deadline decides when a business must be sold, so the questions we ask are the ones an owner asks: is this company stronger than it was last year, and will it still be thriving in twenty?',
        'That is what we mean by investing like a partner. We sit on the same side of the table as the people who run the business, we share the patience good companies need, and we measure success in years of steady compounding, not in a quick resale.',
      ],
    },
    {
      label: 'Perdura vs. Private Equity',
      heading: 'The same capital, a very different relationship.',
      table: {
        head: ['', 'Typical private equity fund', 'Perdura Capital'],
        rows: [
          ['Time horizon', 'A fixed fund life with a date to return investors’ money', 'No fund start date and no end date'],
          ['Holding period', 'Usually sold again within a few years', 'Held for the long term, with no forced exit'],
          ['Role', 'Owner of an asset to improve and sell', 'Partner alongside owners and management'],
          ['How growth is built', 'Often debt and a higher price at sale', 'Economies of scale, complementary acquisitions and reinvested earnings'],
          ['The owner', 'Often cashes out and steps away', 'Encouraged to keep growing and building long-term wealth'],
          ['Measure of success', 'The return at exit', 'A stronger, more valuable business every year'],
        ],
      },
      note: 'The private equity column describes the usual fund model. Individual firms differ.',
    },
    {
      label: 'How We Build Value',
      heading: 'Growth that comes from the business, not from financial engineering.',
      cards: [
        {
          title: 'Economies of scale',
          text: 'A business in a larger family buys better, borrows better and shares what it could not afford alone: purchasing power, technology, finance and talent. Each company gains those advantages while keeping its own name and character.',
        },
        {
          title: 'Complementary businesses',
          text: 'We buy businesses that fit together: a neighboring service, a new region, a supplier, a shared customer. Each addition should make the others stronger, opening new sales, filling gaps and widening what the group can offer.',
        },
        {
          title: 'Financial and operational expertise',
          text: 'Our founder spent 30 years as a CFO and advisor and has worked on multiple private equity deals. That experience goes into every company through clear reporting, cash forecasting and practical systems, with AI where it earns its keep.',
        },
        {
          title: 'Sustainable growth',
          text: 'We favor steady, durable growth over growth bought with heavy debt. Earnings go back into people, equipment and systems, so the business is built to last through good markets and hard ones.',
        },
      ],
    },
    {
      label: 'For Owners',
      heading: 'Your business keeps growing. So does your wealth.',
      paragraphs: [
        'Taking on an investor does not have to mean walking away from what you built. We want owners to keep growing, as leaders and financially. Where an owner wishes to stay involved, we look for a structure that lets them keep sharing in the value they help create, so a transaction becomes the start of long-term wealth and not the end of the story.',
        'It also means your people, your name and your standards are treated as the assets they are. We are investing in what already works, and our job is to give it more room, more resources and more time.',
      ],
    },
  ],
  faq: [
    {
      q: 'How is Perdura Capital different from a private equity fund?',
      a: 'A private equity fund usually has a fixed life and must sell its companies to return money to its investors. Perdura Capital invests like a partner: it has no fund start date or end date, focuses on long-term sustainable businesses, and is never forced to sell on a schedule.',
    },
    {
      q: 'Does Perdura Capital have a deadline to sell the businesses it invests in?',
      a: 'No. Perdura has no limitation on fund start or end dates, so there is no deadline that forces a sale. Businesses are held for the long term.',
    },
    {
      q: 'What kinds of businesses does Perdura Capital invest in?',
      a: 'Established, sustainable businesses with essential products or services, a defensible market position, quality leadership and room to grow. Perdura works with mid-sized companies and owners across the United States.',
    },
    {
      q: 'How does Perdura Capital help a business grow?',
      a: 'Through economies of scale, by buying complementary businesses that strengthen one another, and by bringing financial and operational expertise such as clear reporting, cash forecasting and practical technology.',
    },
    {
      q: 'What happens to the owner after Perdura invests?',
      a: 'Perdura wants owners to keep growing and to generate long-term wealth. Owners who wish to stay involved can keep leading the business, with Perdura as a partner beside them.',
    },
    {
      q: 'Does Perdura buy whole companies or partial stakes?',
      a: 'Both. Perdura takes majority and strategic minority positions, depending on what suits the business and its owner.',
    },
    {
      q: 'How do I start a conversation with Perdura Capital?',
      a: 'Use the inquiry form on this page. First conversations are confidential and carry no obligation.',
    },
  ],
  guides: [
    'permanent-capital-vs-private-equity-vs-family-office',
    'what-is-permanent-capital',
    'selling-your-business-to-a-long-term-owner',
    'how-mid-market-business-valuation-works',
  ],
  inquiryTrack: 'founder-succession',
  inquiryNote: 'Inquiry regarding an equity partnership with Perdura Capital.',
  cta: 'Start a confidential conversation',
};

export const REAL_ESTATE: Discipline = {
  accent: '#1B4D45',
  eyebrow: 'Perdura Capital · Real Estate',
  h1: 'Real Estate, Sourced Quietly and Underwritten With Experience.',
  lead:
    'Perdura Capital looks for opportunities in every area of real estate. We specialize in off-market deals, lending and co-GP partnerships, and we take on development, deal consultation and analysis. Our team brings a combined 80 years of real estate experience to each one.',
  image: '/src/assets/images/real_assets_commercial_1796239488311.jpg',
  imageAlt: 'Limestone and glass commercial real estate atrium',
  logo: '/assets/perdura-real-estate-logo.png',
  logoAlt: 'Perdura Real Estate logo',
  facts: [
    ['80 years', 'Combined real estate experience on our team'],
    ['All areas', 'Of real estate considered'],
    ['Off-market', 'Deals are our specialty'],
    ['Flexible', 'Buyer, lender, co-GP or advisor'],
  ],
  quote: 'The best deals rarely carry a sign out front. They arrive through relationships.',
  sections: [
    {
      label: 'An Open Mandate',
      heading: 'Eighty years of combined experience, and no narrow box.',
      paragraphs: [
        'Many real estate investors define themselves by what they will not do: one property type, one city, one deal size. We keep the door open. Perdura looks for opportunities in all areas of real estate, from income-producing property to ground-up development.',
        'What makes that breadth workable is experience. Our real estate team has a combined 80 years in the business, through rising markets and falling ones. They know that the same building can be a fine investment or a poor one depending on the price, the debt and the plan.',
        'We are also flexible about our role. Sometimes we are the buyer. Sometimes we are the lender, a co-general partner beside another sponsor, or an advisor helping someone else reach a sound decision.',
      ],
    },
    {
      label: 'How We Invest',
      heading: 'Four ways we put capital and experience to work.',
      cards: [
        {
          title: 'Off-market deals',
          text: 'Our specialty. Many good properties never reach a public listing and change hands through relationships with owners, lenders, attorneys and brokers. Sourcing this way gives sellers privacy and a serious counterparty, and gives us time to study a property properly.',
        },
        {
          title: 'Lending',
          text: 'We lend on real estate as well as invest in it. For owners and sponsors who need capital for a purchase or a project, we shape each loan around the property and the plan, case by case.',
        },
        {
          title: 'Co-GP partnerships',
          text: 'We join other sponsors as a co-general partner, sharing the capital, the work and the decisions of a deal. The sponsor gains an experienced partner with resources. We gain an operator who knows the property and the market first-hand.',
        },
        {
          title: 'Development',
          text: 'We take part in development, from early feasibility to a finished, occupied property, where the numbers and the team support it.',
        },
      ],
    },
    {
      label: 'Deal Consultation & Analysis',
      heading: 'A second set of experienced eyes on your deal.',
      paragraphs: [
        'Not every conversation ends in an investment, and it does not need to. Owners, buyers and sponsors come to us for deal consultation and analysis: an independent, experienced read on whether a deal works and how it could be structured better.',
      ],
      list: [
        'Underwriting the income, costs and debt of a property',
        'Testing the assumptions behind a purchase price or a development budget',
        'Weighing structures: outright purchase, loan or partnership',
        'Finding the risks in leases, tenants, construction and financing before they become expensive',
      ],
    },
    {
      label: 'Who We Work With',
      heading: 'If real estate is involved, we are worth a call.',
      cards: [
        {
          title: 'Property owners',
          text: 'Considering a quiet sale without a public listing, or looking for a long-term partner in a property you want to keep.',
        },
        {
          title: 'Sponsors and developers',
          text: 'With a deal or a site in hand and room for a co-GP partner who brings capital and experience.',
        },
        {
          title: 'Borrowers',
          text: 'Who need real estate financing shaped around a specific property and plan.',
        },
        {
          title: 'Buyers and investors',
          text: 'Who want an experienced, independent analysis before they commit.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'What types of real estate does Perdura Capital invest in?',
      a: 'Perdura Capital looks for opportunities in all areas of real estate. It specializes in off-market deals, lending and co-GP partnerships, and also takes on development.',
    },
    {
      q: 'What is an off-market real estate deal?',
      a: 'An off-market deal is a property sold without a public listing. It usually comes through relationships with owners, lenders, attorneys and brokers. Sellers gain privacy, and buyers face less competition and have more time to study the property.',
    },
    {
      q: 'What does co-GP mean in real estate?',
      a: 'Co-GP means co-general partner. Two or more parties share the general partner role in a deal, including the capital, the work and the decisions. Perdura Capital joins other sponsors as a co-GP on real estate deals.',
    },
    {
      q: 'Does Perdura Capital lend on real estate?',
      a: 'Yes. Lending is one of its real estate specialties. Each loan is shaped around the property and the plan, case by case.',
    },
    {
      q: 'How much real estate experience does the Perdura team have?',
      a: 'The Perdura real estate team has a combined 80 years of real estate experience.',
    },
    {
      q: 'Can Perdura Capital review a deal it is not investing in?',
      a: 'Yes. Perdura offers deal consultation and analysis for owners, buyers and sponsors, including underwriting and advice on how a deal could be structured.',
    },
    {
      q: 'How do I bring a real estate deal to Perdura Capital?',
      a: 'Use the inquiry form on this page with a short description of the property or project. Conversations are confidential.',
    },
  ],
  guides: ['off-market-commercial-real-estate', 'what-is-permanent-capital', 'private-credit-for-mid-market-businesses'],
  inquiryTrack: 'institutional-investor',
  inquiryNote: 'Inquiry regarding real estate: off-market deal, lending, co-GP, development or deal analysis.',
  cta: 'Bring us a deal',
};
