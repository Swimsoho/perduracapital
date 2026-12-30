// Long-form copy for the Lending page, in the same shape as the Equity and Real Estate pages.
import type { Discipline } from './disciplines';

// How Perdura describes its own part in a bank or SBA loan. Used in the introduction,
// the first section and the questions, so the wording changes in one place.
const ROLE = 'negotiated with banks and lenders on your behalf';

export const LENDING: Discipline = {
  accent: '#9E6330',
  eyebrow: 'Perdura Capital · Lending & Business Financing',
  h1: 'Business Financing That Fits the Business.',
  lead: `Perdura Capital helps companies find the best financing for the business and its needs: SBA loans, business lines of credit, term and equipment loans, and working capital, ${ROLE}. We combine 30 years of financial experience with long-standing banking relationships. And when a loan is already in default, we help the owner work it out with the lender.`,
  image: '/src/assets/images/hero_architecture_monolith_1796239487732.jpg',
  imageAlt: 'Stone and bronze bank headquarters building',
  facts: [
    ['SBA loans', '7(a) and 504, for purchases, property and growth'],
    ['Lines of credit', 'Working capital you draw only when you need it'],
    ['Loan defaults', 'Workouts, restructuring and refinancing'],
    ['30 years', 'Of financial experience, plus banking relationships'],
  ],
  quote: 'The right loan is the one the business can carry comfortably in a slow month, not only in a good one.',
  sections: [
    {
      label: 'A Lender’s Eye, on Your Side',
      heading: 'Most owners borrow a few times in a lifetime. We do this every day.',
      paragraphs: [
        'Borrowing is one of the biggest decisions an owner makes, and the choices are confusing. A term loan, a line of credit, an SBA loan and a merchant cash advance can all put the same amount in the bank, yet they cost very different amounts and carry very different risks.',
        'We start with the business, not the product. What is the money for? How quickly will it pay for itself? What can the company comfortably repay in a slow month? The answers point to the right kind of financing, and often to a mix of two.',
        'Then we do the work. Our founder spent 30 years as a CFO, so we prepare the financial package the way a credit officer wants to read it, take it to the banks best suited to it, and negotiate the terms with you through closing.',
      ],
    },
    {
      label: 'Negotiating With Banks',
      heading: 'Financial experience and banking relationships, working for the borrower.',
      paragraphs: [
        'A bank’s first offer is rarely its best, and two banks can look at the same company and offer very different loans. Most owners never see that, because they ask the one bank they already use and accept what comes back.',
        'We sit on your side of the table. We know how banks assess risk, which lenders are active in your industry and size, and which terms have room to move. Combined with our banking relationships, that lets us bring the request to the right people and negotiate the best solution for the business and what it needs.',
      ],
      cards: [
        {
          title: 'The right banks',
          text: 'Lenders differ in the industries, loan sizes and risks they want. We take your request to the ones most likely to say yes on good terms, instead of the one that happens to hold your checking account.',
        },
        {
          title: 'A case a banker can approve',
          text: 'We present the numbers, the story behind them and the answers to the questions a credit committee will ask, so the decision is easier and faster.',
        },
        {
          title: 'Terms, not only the rate',
          text: 'We negotiate the points that shape daily life with a loan: the repayment period, covenants, collateral, personal guarantees, fees and prepayment terms.',
        },
        {
          title: 'More than one offer',
          text: 'Where we can, we bring competing proposals and compare them with you side by side, so you choose with the full picture.',
        },
      ],
    },
    {
      label: 'Ways to Finance a Business',
      heading: 'Match the loan to what the money is for.',
      table: {
        head: ['', 'Best used for', 'How it works'],
        rows: [
          ['SBA 7(a) loan', 'Buying a business, working capital, equipment, refinancing, owner-occupied property', 'A bank loan partly guaranteed by the U.S. Small Business Administration, repaid monthly over a long term'],
          ['SBA 504 loan', 'Buying or building owner-occupied real estate and long-life equipment', 'A bank loan paired with a fixed-rate loan from a Certified Development Company, with a smaller down payment'],
          ['Business line of credit', 'Payroll, inventory and the gap between paying suppliers and being paid', 'A revolving limit you draw and repay as needed, paying interest only on what you use'],
          ['Term loan', 'A one-time investment with a clear payback', 'A fixed amount repaid on a set schedule'],
          ['Equipment financing', 'Machinery, vehicles and technology', 'A loan or lease secured by the equipment itself'],
          ['Bridge loan', 'A short gap before a sale, a refinance or permanent financing', 'A short-term loan with a defined way out'],
          ['Private credit', 'Larger or more complex needs a bank will not fit', 'A loan negotiated directly with a non-bank lender, senior or subordinated'],
        ],
      },
      note: 'Every loan depends on lender approval and on the business qualifying. We do not publish rates because they change with the market, the lender and the borrower.',
    },
    {
      label: 'SBA Loans',
      heading: 'Government-backed loans with longer terms and lower down payments.',
      paragraphs: [
        'The SBA does not usually lend money itself. It guarantees part of a loan made by an approved bank or lender, which lets that lender offer longer repayment terms and smaller down payments than a conventional loan would allow.',
        'SBA loans reward preparation. The application asks for tax returns, financial statements, projections, a clear use of funds and personal financial information from the owners. A well-prepared package is the difference between a quick approval and months of back-and-forth.',
      ],
      cards: [
        {
          title: 'SBA 7(a)',
          text: 'The SBA’s main and most flexible program, for up to $5 million. Owners use it to buy a business, add working capital, purchase equipment, refinance existing debt or buy the building they operate from. Terms run up to 10 years for working capital and equipment and up to 25 years for real estate.',
        },
        {
          title: 'SBA 504',
          text: 'Long-term, fixed-rate financing for major fixed assets such as owner-occupied buildings and heavy equipment, generally up to $5 million. A typical project is funded about 50% by a bank, 40% through a Certified Development Company and 10% by the owner.',
        },
        {
          title: 'Using both',
          text: 'Since July 2026 the SBA lets eligible borrowers combine a 7(a) loan and a 504 loan for up to $10 million in SBA-backed financing, which opens the program to larger growing companies.',
        },
        {
          title: 'What we do',
          text: 'We judge whether SBA financing is the right fit, choose between 7(a) and 504, build the financial package and projections, match you with a suitable SBA lender and manage the process through closing.',
        },
      ],
      note: 'SBA program limits and terms are as published on sba.gov in December 2026. The SBA changes them from time to time.',
    },
    {
      label: 'Lines of Credit',
      heading: 'Working capital you pay for only when you use it.',
      paragraphs: [
        'A line of credit is the financing most healthy businesses should have before they need it. It covers the weeks between paying suppliers and staff and collecting from customers, absorbs a seasonal dip, and lets you say yes to a large order.',
        'Lenders set the limit from the strength of the business. Some lines are based on cash flow. Others, called asset-based lines, are tied to receivables and inventory and grow as sales grow. Either way the line is usually reviewed each year, so the reporting you give the bank matters as much as the application.',
      ],
      list: [
        'Sizing the line from a real cash flow forecast, not a guess',
        'Choosing between a cash-flow line and an asset-based line',
        'Negotiating covenants you can live with in a hard quarter',
        'Setting up the monthly reporting that keeps the line renewed',
        'Replacing expensive short-term debt with a proper line',
      ],
    },
    {
      label: 'General Business Financing',
      heading: 'Whatever the business needs money for, there is a right way to borrow it.',
      cards: [
        {
          title: 'Growth and expansion',
          text: 'A new location, a new product line or a larger team, financed over a period that matches how long the investment takes to pay back.',
        },
        {
          title: 'Buying a business or a partner’s share',
          text: 'Acquisition loans and partner buyouts, often with an SBA 7(a) loan and sometimes with a note from the seller alongside it.',
        },
        {
          title: 'Equipment and vehicles',
          text: 'Loans and leases secured by the equipment, which preserve cash and keep your line of credit free for working capital.',
        },
        {
          title: 'Owner-occupied real estate',
          text: 'Buying the building you operate from, typically with an SBA 504 or a conventional commercial mortgage.',
        },
        {
          title: 'Refinancing and consolidation',
          text: 'Replacing several expensive or short-term loans with one loan the business can carry, with a payment that fits its cash flow.',
        },
        {
          title: 'Bridge and private credit',
          text: 'When timing is tight or a bank will not fit the situation, we arrange bridge loans and senior or subordinated private credit, structured case by case.',
        },
      ],
    },
    {
      label: 'Help With Loan Defaults',
      heading: 'A missed payment or a broken covenant is a problem to solve, not the end of the business.',
      paragraphs: [
        'Default has a wider meaning than most owners expect. Missing a payment is one kind. Breaching a covenant, such as a minimum level of profit or cash, is another, and it can happen while every payment is being made on time.',
        'The worst response is silence. Lenders generally prefer a workable plan to a forced collection, because collection is slow and costly for them too. An owner who comes forward early, with honest numbers and a credible plan, has far more options than one who waits for a demand letter.',
        'We act as the financial side of your team. We build the picture the lender needs to see, propose a realistic way forward and negotiate it with you. Having been on the credit side of the table, we know what a lender can agree to and what it cannot.',
      ],
      list: [
        'A 13-week cash flow forecast that shows what the business can truly pay',
        'Forbearance agreements that give the business time to recover',
        'Loan modifications: a longer term, interest-only periods or reset covenants',
        'Refinancing the loan with a different lender',
        'Workouts on SBA loans, including offers in compromise where they apply',
        'Addressing personal guarantees and collateral as part of the resolution',
        'Rebuilding the books and reporting so the business can qualify for new credit again',
      ],
      note: 'We are financial advisors, not attorneys, and this is not legal advice. In a default we work alongside your attorney. Lenders and the SBA make their own decisions, so no outcome can be guaranteed. Perdura Capital is not affiliated with the SBA.',
    },
    {
      label: 'How It Works',
      heading: 'From first call to funded, in four steps.',
      cards: [
        {
          title: 'A confidential conversation',
          text: 'You tell us what the money is for, how the business is performing and what debt it already has.',
        },
        {
          title: 'Our assessment',
          text: 'We review the financials and tell you plainly what is realistic: which kinds of financing fit, roughly how much the business can support, and what a lender will ask for.',
        },
        {
          title: 'The package',
          text: 'We prepare the financial statements, projections and summary a lender needs, and present them to the banks best suited to the request.',
        },
        {
          title: 'Terms and closing',
          text: 'We compare the offers with you, negotiate the terms that matter and stay involved until the loan is funded.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'What business financing does Perdura Capital help with?',
      a: `Perdura Capital helps business owners with SBA 7(a) and 504 loans, business lines of credit, term loans, equipment financing, working capital, refinancing, and acquisition loans, ${ROLE}. It also arranges bridge loans and private credit, and helps owners resolve loans that are in default.`,
    },
    {
      q: 'Is Perdura Capital an SBA lender?',
      a: `No. SBA loans are made by SBA-approved banks and lenders and partly guaranteed by the U.S. Small Business Administration. Perdura Capital helps owners decide whether an SBA loan fits, prepares the application package, and takes it to SBA lenders. The loan is ${ROLE}.`,
    },
    {
      q: 'Why use Perdura Capital instead of going straight to my bank?',
      a: 'One bank can only offer its own products on its own terms. Perdura Capital brings 30 years of financial experience and its banking relationships to find the lenders that suit the business, presents the request the way a credit officer wants to see it, and negotiates the terms, so the owner can compare solutions before choosing.',
    },
    {
      q: 'What is the difference between an SBA 7(a) loan and an SBA 504 loan?',
      a: 'An SBA 7(a) loan is a flexible, general-purpose loan of up to $5 million that can fund a business purchase, working capital, equipment, refinancing, or owner-occupied real estate. An SBA 504 loan is long-term, fixed-rate financing for major fixed assets such as buildings and heavy equipment, made through a Certified Development Company alongside a bank loan.',
    },
    {
      q: 'How much can a business borrow with an SBA loan?',
      a: 'As of December 2026, a 7(a) loan can be up to $5 million and a 504 loan is generally up to $5 million. Since July 2026, eligible borrowers can combine the two for up to $10 million in SBA-backed financing. What a specific business can borrow depends on its cash flow, collateral, and the lender.',
    },
    {
      q: 'What is a business line of credit and when should I use one?',
      a: 'A business line of credit is a revolving borrowing limit. You draw on it when you need cash, repay it as customers pay you, and pay interest only on what you have drawn. It suits short-term needs such as payroll, inventory, and seasonal gaps, not long-term purchases like equipment or property.',
    },
    {
      q: 'What should I do if my business loan is in default?',
      a: 'Contact the lender early and bring a plan. Lenders usually prefer a workable solution to a forced collection. Options include a forbearance agreement, a loan modification, a refinance with another lender, or a negotiated settlement. Perdura Capital prepares the financial case and negotiates alongside the owner and the owner’s attorney.',
    },
    {
      q: 'Can a defaulted SBA loan be settled?',
      a: 'In some cases. The SBA has a process called an offer in compromise, under which a borrower who cannot repay in full may propose a settlement, usually after the business assets have been dealt with. Approval depends on the borrower’s finances and is decided by the lender and the SBA.',
    },
    {
      q: 'What do lenders look for in a business loan application?',
      a: 'Lenders look at whether cash flow comfortably covers the loan payments, the business’s track record, existing debt, the collateral available, the owners’ credit and experience, and a clear purpose for the money. Accurate, current financial statements matter more than anything else.',
    },
    {
      q: 'Does Perdura Capital work with businesses across the United States?',
      a: 'Yes. Perdura Capital is based in New York and works with business owners nationwide.',
    },
    {
      q: 'How do I get started?',
      a: 'Use the inquiry form on this page with a short description of the business and what the financing is for. The first conversation is confidential and carries no obligation.',
    },
  ],
  guides: [
    'private-credit-for-mid-market-businesses',
    'how-to-build-a-13-week-cash-flow-forecast',
    'what-a-fractional-cfo-does',
  ],
  inquiryTrack: 'business-financing',
  inquiryNote: 'Inquiry regarding business financing: SBA loan, line of credit, business loan, or help with a loan in default.',
  cta: 'Talk to us about financing',
};
