// Long-form Resources content. Plain data (no React) so vite.config can also
// write each article into its own static HTML page for search engines.

export interface Article {
  slug: string;
  category: 'Capital' | 'Equity' | 'Real Estate' | 'Lending' | 'AI Advisory' | 'CFO Services' | 'Platforms' | 'Industry';
  accent: string;
  title: string;
  description: string;
  minutes: number;
  // Internal page this article supports, and the label of the link to it.
  related: 'capital' | 'equity' | 'realEstate' | 'ai' | 'cfo' | 'projects';
  relatedLabel: string;
  takeaways: string[];
  // A section renders its paragraphs, then the table, then the numbered steps, then the note.
  sections: {
    heading: string;
    paragraphs: string[];
    table?: { head: string[]; rows: string[][] };
    steps?: string[];
    note?: string;
  }[];
  faq?: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  // ISO date; articles without one were published on ARTICLES_PUBLISHED.
  published?: string;
}

export const ARTICLES_PUBLISHED = '2026-12-11';

// Named author for every article: shown as the byline and in each page's structured data.
export const AUTHOR = { name: 'Craig Swimmer', title: 'Founder and CEO' };

export const ARTICLES: Article[] = [
  {
    slug: 'what-is-permanent-capital',
    category: 'Capital',
    accent: '#2A3B4C',
    title: 'What Is Permanent Capital? How It Differs From Traditional Private Equity',
    description:
      'Permanent capital has no fund clock and no forced exit. Learn how it works, how it differs from traditional private equity, and which businesses it suits.',
    minutes: 5,
    related: 'capital',
    relatedLabel: 'See how Perdura deploys permanent capital',
    takeaways: [
      'Permanent capital is investment capital with no fixed date by which it must be returned.',
      'A traditional private equity fund usually has a set life, which means every company it buys must eventually be sold.',
      'Without an exit deadline, decisions can be judged on long-term cash flow instead of the next sale price.',
      'It suits steady, essential businesses whose owners care what happens after they sell.',
    ],
    sections: [
      {
        heading: 'A plain definition',
        paragraphs: [
          'Permanent capital is money invested without a fixed date by which it has to be handed back. The owner of that capital can hold a business, a building, or a loan for as long as holding it makes sense. Family holding companies, some insurers, and long-term holding companies all work this way.',
          'The term is easiest to understand next to its opposite. Most private equity is raised in funds with a set life, commonly around ten years. Investors commit money, the manager buys companies in the first few years, and the companies are sold in the later years so the money can be returned. The structure works, and it has built many good businesses. It also puts a clock on every decision.',
        ],
      },
      {
        heading: 'What the fund clock changes',
        paragraphs: [
          'When a company must be sold within a few years, its owner naturally favors actions that raise the sale price inside that window. Some of those actions are healthy, such as better reporting or a stronger sales team. Others are less so: deferring maintenance, trimming training, or adding debt to lift returns on paper.',
          'An owner with no exit date faces a different question. Instead of asking what a buyer will pay in year five, the owner asks what the business will earn in year fifteen. A new plant, a replacement software system, or an apprenticeship program can take many years to pay back. Under permanent ownership those projects are easier to approve, because the owner will still be there when the payback arrives.',
        ],
      },
      {
        heading: 'How returns are earned',
        paragraphs: [
          'A fund earns most of its return on the day it sells. A permanent owner earns its return from the cash the business produces year after year, and from reinvesting that cash at good rates. This is compounding in its simplest form. A business that reinvests its earnings sensibly for twenty-five years ends up far larger than the same business sold and resold every five, in part because each sale brings fees, taxes, new debt, and a period of disruption.',
          'Permanent capital also tends to use less borrowing. Debt magnifies a return over a short hold, but it also makes a company fragile in a bad year. An owner planning to hold through several economic cycles has good reason to keep the balance sheet conservative.',
        ],
      },
      {
        heading: 'Which businesses it suits',
        paragraphs: [
          'Permanent capital is a natural fit for companies that sell something people keep needing: industrial services, specialty manufacturing, distribution, commercial services, and professional firms. These businesses rarely double in a year, but they produce dependable cash flow and reward steady reinvestment.',
          'It also suits a particular kind of seller. Many founders care about more than the price. They want their name to stay on the door, their people to keep their jobs, and their customers to be looked after. A buyer who intends to keep the company whole can make those commitments credibly. A buyer who must sell again in five years cannot promise what the next owner will do.',
        ],
      },
      {
        heading: 'The trade-offs',
        paragraphs: [
          'Permanent capital is not better in every case. A company that needs a fast, heavily funded turnaround may be better served by a specialist with a short, intense plan. Founders who want the very highest headline price may find it from a buyer willing to use more debt. And a long hold only works if the owner stays disciplined, because there is no sale date to force a review.',
          'The right question for an owner is which kind of partner matches the future they want for the business. For companies built to last, capital built to last is usually the closest match.',
        ],
      },
    ],
  },
  {
    slug: 'selling-your-business-to-a-long-term-owner',
    category: 'Equity',
    accent: '#2A3B4C',
    title: 'Founder Succession: What to Expect When Selling Your Business to a Long-Term Owner',
    description:
      'A practical guide for founders planning succession: majority and minority deals, what long-term buyers look for, how the process runs, and how to prepare.',
    minutes: 6,
    related: 'equity',
    relatedLabel: 'Read about Perdura equity investments',
    takeaways: [
      'Succession is a multi-year project. Owners who start early have more choices and more leverage.',
      'A majority sale transfers control; a minority investment brings in a partner while the founder keeps it.',
      'Long-term buyers pay most attention to durable demand, customer retention, and the strength of the team below the founder.',
      'Clean financial statements and documented processes raise both the price and the odds of closing.',
    ],
    sections: [
      {
        heading: 'Why succession deserves an early start',
        paragraphs: [
          'Most founders spend decades building a company and only a few months thinking about who will own it next. That imbalance is costly. A sale arranged in a hurry, after a health scare or a lost key customer, leaves the owner with few options. A transition planned three to five years ahead lets the owner choose the buyer, the structure, and the timing.',
          'Planning early does not mean selling early. It means knowing what the business is worth, what a buyer would question, and what you personally want from the years after the deal.',
        ],
      },
      {
        heading: 'Majority sale or minority partner',
        paragraphs: [
          'In a majority transaction the buyer acquires control, usually more than half of the equity and often all of it. The founder may stay on as chief executive, move to the board, or step back over an agreed period. Many founders keep a meaningful ownership stake so they share in future growth.',
          'In a minority transaction the founder keeps control and sells a smaller stake. This can provide personal liquidity, fund an expansion, or buy out a retiring partner. The investor typically receives board representation and a say over a short list of major decisions.',
          'Neither structure is better in the abstract. The choice depends on how long the founder wants to keep running the company and whether a successor is already in place.',
        ],
      },
      {
        heading: 'What a long-term buyer looks for',
        paragraphs: [
          'A buyer who intends to hold for decades reads a business differently from one planning a resale. The first question is whether customers will still need the product in twenty years. The second is whether the company holds a position that competitors cannot easily take: a reputation, a specialty, a location, a set of long relationships.',
          'The third question is about people. A company that depends entirely on its founder is hard for anyone to own. Buyers look for a capable management layer, low turnover among skilled staff, and a culture that will survive a change at the top. Finally they look at the quality of earnings: steady margins, repeat revenue, and customers spread widely enough that no single account can sink the year.',
        ],
      },
      {
        heading: 'How the process usually runs',
        paragraphs: [
          'A typical process starts with a confidential conversation and a non-disclosure agreement. The buyer reviews summary financials and, if interested, offers a letter of intent setting out price, structure, and key terms. Due diligence follows: a detailed review of financial records, contracts, customers, employees, tax, and legal matters. The parties then negotiate a purchase agreement and close.',
          'From first meeting to closing commonly takes several months. The single biggest cause of delay is incomplete information, which is the part an owner can control.',
        ],
      },
      {
        heading: 'How to prepare',
        paragraphs: [
          'Start with the numbers. Monthly financial statements produced on time, a clear record of one-off and personal expenses, and a simple forecast all build confidence. Next, write down how the business runs. Pricing rules, supplier terms, and key customer relationships should not live only in the founder’s head.',
          'Then build the team. Give managers real authority well before a sale, so a buyer can see the company operating without daily direction from the owner. And decide what matters to you beyond price: the fate of the brand, the location, the employees. A long-term owner can write those priorities into the deal, but only if you know what they are.',
        ],
      },
    ],
  },
  {
    slug: 'off-market-commercial-real-estate',
    category: 'Real Estate',
    accent: '#1B4D45',
    title: 'Off-Market Commercial Real Estate: How Income-Producing Property Is Sourced and Underwritten',
    description:
      'How long-term investors find off-market commercial and industrial property, and the measures they use to underwrite it: NOI, cap rate, DSCR, and lease quality.',
    minutes: 6,
    related: 'realEstate',
    relatedLabel: 'Read about Perdura real estate',
    takeaways: [
      'Off-market property changes hands through relationships instead of a public listing.',
      'Net operating income (NOI) is rent and other income minus operating costs, before debt payments.',
      'The cap rate is NOI divided by price. It is a snapshot of yield, not a full measure of return.',
      'Lease length, tenant strength, and realistic repair budgets matter more than a headline yield.',
    ],
    sections: [
      {
        heading: 'What off-market means',
        paragraphs: [
          'A commercial property is off-market when it is sold without being publicly listed. The owner may want privacy, may wish to avoid disturbing tenants, or may simply prefer a quiet sale to a known buyer. These transactions come through relationships with owners, lenders, attorneys, brokers, and operating businesses.',
          'For a buyer, the appeal is less competition and more time to study the asset. Off-market does not mean cheap, though. Without a bidding process there is no crowd to confirm the price, so the buyer’s own underwriting has to carry the full weight of the decision.',
        ],
      },
      {
        heading: 'Start with net operating income',
        paragraphs: [
          'Income-producing property is valued on the income it produces. The core figure is net operating income, or NOI: rent and other income, minus the costs of running the property such as taxes, insurance, maintenance, and management. Loan payments and income tax are left out, so NOI describes the building itself and not the way a particular owner financed it.',
          'Careful buyers rebuild NOI from the leases and the bills, and do not rely on a seller’s summary. They check that rents are actually being collected, that expenses are complete, and that any recent jump in income is likely to last.',
        ],
      },
      {
        heading: 'Cap rates in plain terms',
        paragraphs: [
          'The capitalization rate, or cap rate, is NOI divided by the purchase price. A building earning $500,000 a year in NOI and priced at $8 million has a cap rate of 6.25 percent. Lower cap rates mean buyers are paying more for each dollar of income, usually because they see the income as safer or expect it to grow.',
          'A cap rate is a snapshot. It says nothing about what happens when a lease expires, a roof needs replacing, or interest rates move. Two buildings at the same cap rate can be very different investments.',
        ],
      },
      {
        heading: 'Leases and tenants',
        paragraphs: [
          'The lease is where the income comes from, so it deserves the closest reading. Underwriters look at how many years remain, whether rent rises over time, who pays for taxes, insurance, and repairs, and what options the tenant holds. They also study the tenant: its financial strength, how important the site is to its operations, and how costly it would be for it to move.',
          'Buildings occupied by operating businesses with a real reason to stay tend to produce the steadiest income. A specialized industrial facility that would be expensive to relocate is a different risk from generic space a tenant could leave at the end of the term.',
        ],
      },
      {
        heading: 'Debt, reserves, and the downside',
        paragraphs: [
          'Lenders measure safety with the debt service coverage ratio, or DSCR: NOI divided by annual loan payments. A ratio of 1.25 means the property earns 25 percent more than it needs to service its debt. Long-term owners often borrow less than a lender would allow, so that a vacancy or a period of higher rates does not force a sale.',
          'Sound underwriting also sets money aside for roofs, paving, mechanical systems, and the cost of re-leasing space. These items are easy to leave out of a projection and impossible to avoid in real life.',
        ],
      },
      {
        heading: 'Why a long hold changes the analysis',
        paragraphs: [
          'An investor who plans to sell in a few years depends heavily on the price at exit, which nobody can know in advance. An investor who plans to hold for decades depends on the income, the condition of the building, and the quality of the location. That shifts attention toward durable tenants, conservative debt, and steady reinvestment in the property, and it makes real estate a useful companion to a portfolio of operating businesses.',
        ],
      },
    ],
  },
  {
    slug: 'private-credit-for-mid-market-businesses',
    category: 'Lending',
    accent: '#9E6330',
    title: 'Private Credit for Mid-Market Businesses: Senior Debt, Subordinated Debt, and Bridge Loans Explained',
    description:
      'A plain-English guide to private credit for mid-market companies: senior and subordinated debt, bridge facilities, covenants, and how to choose a lender.',
    minutes: 6,
    related: 'capital',
    relatedLabel: 'Read about Perdura lending',
    takeaways: [
      'Private credit is a loan made by a non-bank lender and negotiated directly with the borrower.',
      'Senior debt is repaid first and costs least; subordinated debt is repaid later and costs more.',
      'A bridge loan is short-term financing that covers a gap until a sale, refinancing, or other event.',
      'The total cost of a loan includes fees, covenants, and flexibility, not only the interest rate.',
    ],
    sections: [
      {
        heading: 'What private credit is',
        paragraphs: [
          'Private credit is lending done by funds, holding companies, and other institutions that are not banks. The loan is negotiated directly between lender and borrower and is usually held by the lender until it is repaid. For mid-market companies, private credit sits alongside traditional bank lending and often complements it.',
          'Businesses turn to private lenders for several reasons. The lender can often move faster, lend against cash flow as well as hard assets, and shape repayment terms around how the business actually earns money. In exchange, the borrower usually pays a higher rate than a bank would charge.',
        ],
      },
      {
        heading: 'Senior debt',
        paragraphs: [
          'Senior debt is first in line. If a company runs into trouble, senior lenders are repaid before anyone else, and their loans are normally secured by the company’s assets. Because the risk is lowest, the interest rate is lowest too. Senior facilities often combine a term loan, repaid over several years, with a revolving line of credit for day-to-day working capital.',
        ],
      },
      {
        heading: 'Subordinated and mezzanine debt',
        paragraphs: [
          'Subordinated debt ranks behind senior debt. The lender accepts being repaid later and charges more for it. Mezzanine financing is a common form: a loan that sits between senior debt and equity and may include a small share in the company’s future value.',
          'Owners use subordinated debt to finance growth, an acquisition, or a partner buyout without selling a large equity stake. It costs more than senior debt but usually far less than giving up ownership.',
        ],
      },
      {
        heading: 'Bridge facilities',
        paragraphs: [
          'A bridge loan covers a short gap. A company may need to close an acquisition before permanent financing is ready, or fund operations until a property sale completes. Bridge loans typically run for months, not years, and are priced to reflect their speed and short life.',
          'The important question with any bridge is what it leads to. A clear, realistic source of repayment should be identified before the loan is drawn.',
        ],
      },
      {
        heading: 'Covenants and structure',
        paragraphs: [
          'Covenants are the promises a borrower makes while a loan is outstanding. Financial covenants set limits, such as a maximum ratio of debt to earnings or a minimum level of cash flow relative to loan payments. Other covenants restrict actions like taking on more debt or paying large dividends without consent.',
          'Covenants are not there to trip a borrower up. Set at sensible levels, they act as an early warning that brings lender and borrower to the table while there is still time to fix a problem. Set too tightly, they can turn one weak quarter into a crisis. This is where structure matters: repayment schedules, covenant levels, and prepayment terms should match the seasonality and investment plans of the actual business.',
        ],
      },
      {
        heading: 'Choosing a lender',
        paragraphs: [
          'Rate is the easiest term to compare and seldom the most important. Borrowers should also weigh fees, how much is repaid each year, what happens if they want to repay early, and how the lender has behaved when other borrowers hit difficulty.',
          'It helps to ask who will hold the loan. A lender who intends to keep it and who understands the business will usually be more constructive than one who plans to sell it on. For an enduring company, the best credit partner is one whose patience matches its own.',
        ],
      },
    ],
  },
  {
    slug: 'where-to-start-with-ai-in-a-mid-market-company',
    category: 'AI Advisory',
    accent: '#255387',
    title: 'Where to Start With AI in a Mid-Market Company',
    description:
      'A practical starting point for mid-market leaders: how to choose a first AI workflow, get data ready, set governance, and run a bounded 30-to-90-day pilot.',
    minutes: 6,
    related: 'ai',
    relatedLabel: 'Explore Perdura AI Advisory',
    takeaways: [
      'Begin with one specific workflow and a measurable result, not with a platform purchase.',
      'Good first candidates are repetitive, document-heavy tasks where a person reviews the output.',
      'Data quality and access rules decide whether a pilot succeeds more often than the model does.',
      'Plan training and human review from day one so the team trusts and keeps the new process.',
    ],
    sections: [
      {
        heading: 'The real obstacle is the starting point',
        paragraphs: [
          'Most mid-market leaders no longer need convincing that artificial intelligence is useful. What they lack is a clear first step. There are dozens of tools, every software vendor has added an assistant, and the risks are hard to judge from the outside. The result is often either inaction or a scattering of experiments that never reach daily use.',
          'A better approach is to treat AI like any other operating investment. Pick one process, define what better looks like, and test it within a fixed time and budget.',
        ],
      },
      {
        heading: 'Choosing the first workflow',
        paragraphs: [
          'The best early projects share a few traits. The work is repetitive and consumes real staff hours. It involves reading or producing documents: invoices, contracts, service tickets, reports. The output can be checked by a person before it affects a customer or the books. And the result can be measured, in hours saved, days removed from a cycle, or errors avoided.',
          'Common examples include drafting monthly management commentary from the ledger, matching invoices to purchase orders, summarizing customer service histories, and answering staff questions from internal procedures. None of these is glamorous. All of them return time to skilled people.',
        ],
      },
      {
        heading: 'Getting the data ready',
        paragraphs: [
          'An AI system is only as reliable as the information it can reach. If financial reports are assembled by hand, procedures are out of date, and customer records are split across systems, the first task is to tidy those sources. This work is rarely wasted, because the business benefits from cleaner data whether or not a model ever touches it.',
          'It is usually enough to prepare the data for the chosen workflow, not for the entire company. A narrow, well-organized data set beats a sprawling, inconsistent one.',
        ],
      },
      {
        heading: 'Governance before go-live',
        paragraphs: [
          'Governance sounds heavy, but the essentials are simple. Decide who may use the tool and what data it may see. Require human approval wherever a mistake would be costly. Keep a log of what the system produced and who signed it off. Check how any outside vendor stores and uses your information, and whether it trains its models on your data.',
          'Settling these points before launch is far easier than adding them after something has gone wrong, and it gives managers the confidence to rely on the output.',
        ],
      },
      {
        heading: 'Running a bounded pilot',
        paragraphs: [
          'A pilot should have a start date, an end date, an owner, and a target. Thirty to ninety days is long enough to see real results and short enough to keep attention. Measure the process before you begin so there is a baseline to compare against.',
          'At the end, make a clear decision: expand, adjust, or stop. Stopping a pilot that did not pay back is a good outcome. It costs little and frees the team for the next candidate.',
        ],
      },
      {
        heading: 'Adoption decides the return',
        paragraphs: [
          'Technically sound pilots fail when the people doing the work do not trust them. Involve the team from the beginning, show them how the tool reaches its output, and keep them in the review loop. Their judgment improves the system, and their confidence is what turns a successful test into a lasting change.',
          'It also pays to stay independent of any single vendor. The right platform depends on the software and data a company already has, and that choice is best made after the workflow is understood.',
        ],
      },
    ],
  },
  {
    slug: 'what-a-fractional-cfo-does',
    category: 'CFO Services',
    accent: '#1B4D45',
    title: 'What a Fractional CFO Does, and When a Growing Company Needs One',
    description:
      'What a fractional CFO delivers, how the role differs from a controller or bookkeeper, how a 13-week cash flow forecast works, and signs your company needs one.',
    minutes: 6,
    related: 'cfo',
    relatedLabel: 'Explore Perdura CFO services',
    takeaways: [
      'A fractional CFO provides senior financial leadership on a part-time basis.',
      'Bookkeepers record transactions, controllers ensure the records are right, and a CFO uses them to guide decisions.',
      'A 13-week cash flow forecast is the standard tool for seeing a cash shortfall before it arrives.',
      'Clean, timely financial data is also the foundation for any later use of AI in finance.',
    ],
    sections: [
      {
        heading: 'The role in brief',
        paragraphs: [
          'A chief financial officer turns a company’s numbers into decisions. A fractional CFO does the same job for part of the week or month, serving companies that need the judgment but not yet a full-time executive. The arrangement is common among businesses that have outgrown basic bookkeeping and now face larger questions about pricing, hiring, borrowing, and investment.',
        ],
      },
      {
        heading: 'Bookkeeper, controller, CFO',
        paragraphs: [
          'The three finance roles are often confused. A bookkeeper records transactions: invoices, payments, payroll. A controller makes sure those records are accurate and complete, closes the books each month, and maintains controls. A CFO looks forward. The CFO asks what the numbers mean, what is likely to happen next, and what the company should do about it.',
          'A business can have excellent bookkeeping and still be flying blind, because accurate history is not the same as insight.',
        ],
      },
      {
        heading: 'What a fractional CFO delivers',
        paragraphs: [
          'The work usually begins with visibility. That means a monthly reporting package the owner can read in ten minutes, with revenue, margin, cash, and a short list of measures that matter for that business. From there the CFO builds a budget and a rolling forecast, so that results can be compared with a plan.',
          'Next comes analysis of where profit is really made. Many companies discover that a few customers or service lines produce most of the margin while others quietly lose money. A CFO also manages relationships with banks and investors, prepares the company for a loan or a sale, and gives the owner a second opinion on major commitments.',
        ],
      },
      {
        heading: 'The 13-week cash flow forecast',
        paragraphs: [
          'Profit and cash are different things. A growing company can report a profit and still run short of cash, because it pays suppliers and staff before customers pay it. The 13-week cash flow forecast is the standard tool for managing that gap.',
          'It lists expected receipts and payments week by week for the next quarter: customer collections, payroll, rent, supplier payments, loan payments, and taxes. Updated weekly, it shows a shortfall many weeks before it arrives, while there is still time to speed up collections, delay a purchase, or arrange a line of credit.',
        ],
      },
      {
        heading: 'Signs it is time',
        paragraphs: [
          'Several signals suggest a company has reached this stage. Monthly results arrive late or cause surprises. The owner cannot say with confidence which customers are profitable. Cash feels tight despite growing sales. A bank, investor, or buyer is asking questions the current team cannot answer. Or the company is weighing a major step, such as an acquisition, a new location, or a large hire, without a model of what it will do to cash.',
        ],
      },
      {
        heading: 'Finance data and AI',
        paragraphs: [
          'Financial systems now connect directly to accounting, banking, and payment platforms, which removes much of the manual work of gathering figures. AI tools can draft commentary and flag unusual movements in margin, receivables, or spending. These tools depend on disciplined data: a sensible chart of accounts, consistent coding, and a regular closing routine.',
          'Putting that foundation in place is core CFO work. It improves decisions immediately, and it prepares the company to use AI across the rest of its operations.',
        ],
      },
    ],
  },
  {
    slug: 'how-mid-market-business-valuation-works',
    category: 'Industry',
    accent: '#9E6330',
    title: 'How Mid-Market Business Valuation Works: EBITDA, Multiples, and What Drives Price',
    description:
      'How buyers value a mid-market business: adjusted EBITDA, valuation multiples, quality of earnings, and the factors that raise or lower what a company is worth.',
    minutes: 6,
    related: 'capital',
    relatedLabel: 'See what Perdura looks for in a business',
    takeaways: [
      'Most mid-market companies are valued as a multiple of adjusted EBITDA.',
      'Adjustments remove one-off and owner-specific items so earnings reflect normal operations.',
      'The multiple reflects risk and growth: recurring revenue, customer spread, and management depth all raise it.',
      'Enterprise value is not the cash a seller receives. Debt, working capital, and deal terms all affect proceeds.',
    ],
    sections: [
      {
        heading: 'The basic formula',
        paragraphs: [
          'Most mid-market businesses are valued with a simple formula: a measure of annual earnings multiplied by a number. The measure is usually EBITDA, which stands for earnings before interest, taxes, depreciation, and amortization. It approximates the cash profit a business produces from operations, before the effects of financing and accounting choices.',
          'The simplicity is deceptive. Both halves of the formula, the earnings figure and the multiple, are open to judgment, and most of a negotiation is spent on them.',
        ],
      },
      {
        heading: 'Adjusted EBITDA',
        paragraphs: [
          'Reported profit in a privately owned company rarely shows what a new owner would earn. Owners may pay themselves above or below a market salary, run personal costs through the business, or have had an unusual year. Adjusted EBITDA corrects for these items so that earnings reflect normal, repeatable operations.',
          'Typical adjustments include one-time legal or relocation costs, owner compensation above a market rate, and income or expenses that will not continue. Every adjustment should be supported by evidence. Buyers accept reasonable ones and push back on those that look like wishful thinking.',
        ],
      },
      {
        heading: 'Where multiples come from',
        paragraphs: [
          'The multiple expresses how much a buyer will pay for each dollar of earnings. It reflects two things: how confident the buyer is that the earnings will continue, and how fast they are likely to grow. Multiples are informed by prices paid for comparable companies, by conditions in credit markets, and by the buyer’s own required return.',
          'Size matters as well. Larger companies generally command higher multiples than smaller ones in the same industry, because they tend to be less dependent on a few people or customers.',
        ],
      },
      {
        heading: 'What raises or lowers a valuation',
        paragraphs: [
          'Several characteristics move a multiple. Revenue that recurs under contract or from habit is worth more than revenue that must be won again each year. A broad customer base is worth more than one where a single account provides a large share of sales. Stable or rising margins signal pricing power. A capable management team means the business does not depend on its owner.',
          'On the other side, heavy capital needs, cyclical demand, customer concentration, and weak financial records all reduce what buyers will pay. Many of these can be improved in the years before a sale, which is one reason early planning pays.',
        ],
      },
      {
        heading: 'Quality of earnings',
        paragraphs: [
          'Before closing, most buyers commission a quality of earnings review. Independent accountants test the reported figures, examine the adjustments, and look at how revenue is recognized, how working capital behaves through the year, and whether any liabilities are missing. Sellers who prepare their own review in advance avoid surprises and tend to keep more of the price they were first offered.',
        ],
      },
      {
        heading: 'Value is not the same as proceeds',
        paragraphs: [
          'The headline figure in a deal is usually enterprise value, the value of the whole business. To arrive at what the owner receives, debt is subtracted and cash is added, and an adjustment is made if working capital at closing is above or below an agreed level.',
          'Structure matters too. Part of the price may be deferred, tied to future performance, or reinvested as a continuing ownership stake. Two offers with the same headline value can leave a seller in very different positions, so terms deserve as much attention as price. For many founders the buyer’s plans for the company, and for the people in it, carry real weight in that comparison.',
        ],
      },
    ],
  },
  {
    slug: 'operational-discipline-in-long-term-ownership',
    category: 'Industry',
    accent: '#255387',
    title: 'Operational Discipline: How Long-Term Owners Build Value Without Financial Engineering',
    description:
      'How patient owners grow mid-market companies through better information, pricing, reinvestment, talent, and practical technology instead of leverage.',
    minutes: 5,
    related: 'capital',
    relatedLabel: 'Read about the Perdura approach',
    takeaways: [
      'Financial engineering changes how a company is financed. Operational discipline changes how well it runs.',
      'Reliable, timely information is the first improvement, because every other decision depends on it.',
      'Pricing, customer mix, and working capital are usually the quickest sources of better cash flow.',
      'Long-term owners can fund projects with long paybacks, such as systems, equipment, and training.',
    ],
    sections: [
      {
        heading: 'Two ways to raise a return',
        paragraphs: [
          'There are two broad ways for an owner to increase the return on a business. One is financial engineering: borrowing more, restructuring the balance sheet, or timing a sale well. The other is operational: making the company earn more through better decisions and better execution.',
          'Financial engineering can lift returns over a short period, but it adds risk and does nothing for customers or employees. Operational improvement is slower and harder, and it lasts. An owner who plans to hold a company for decades has every reason to favor the second path.',
        ],
      },
      {
        heading: 'Information comes first',
        paragraphs: [
          'A management team cannot improve what it cannot see. The first step in most well-run companies is accurate, timely reporting: monthly results within days of month end, margin by customer and product, and a short set of operating measures that everyone understands.',
          'This sounds basic, and it is. It is also where many otherwise strong mid-market companies fall short, because their systems grew by accident over the years. Fixing the flow of information tends to pay for itself quickly, since it exposes problems that were hidden by averages.',
        ],
      },
      {
        heading: 'Pricing, mix, and working capital',
        paragraphs: [
          'With clear information in hand, the quickest gains usually come from three places. The first is pricing. Many companies have not reviewed prices in a structured way for years and undercharge for their most valued work. The second is mix: steering sales effort toward the customers and services that actually earn a margin.',
          'The third is working capital. Collecting receivables a few days sooner, holding less slow-moving stock, and agreeing sensible supplier terms all release cash that can be reinvested without borrowing.',
        ],
      },
      {
        heading: 'Reinvestment with a long view',
        paragraphs: [
          'Durable businesses need continuing investment in equipment, facilities, and systems. Under short-term ownership these projects compete with the need to show strong results before a sale. Under long-term ownership they are judged on their own merits, and a project that pays back over eight years is perfectly acceptable if the owner will be there in year eight.',
          'The same reasoning applies to people. Training, apprenticeships, and careful succession planning for key roles rarely show up in next quarter’s profit. Over a decade they are often the difference between a company that keeps its edge and one that loses it.',
        ],
      },
      {
        heading: 'Technology that earns its place',
        paragraphs: [
          'New technology, including AI, belongs in this picture as a tool and not as a goal. The useful question is where it removes manual work, shortens a cycle, or improves a decision, and whether the saving can be measured. Applied to a specific workflow with proper controls and human review, it can free skilled people for better work. Applied without a clear purpose, it adds cost and confusion.',
        ],
      },
      {
        heading: 'Respecting what already works',
        paragraphs: [
          'Operational discipline does not mean remaking a company in the owner’s image. A business that has prospered for decades did so because of its culture, its relationships, and the judgment of its people. A good long-term owner protects those strengths, adds financial visibility and modern tools where they help, and otherwise leaves capable managers to run the company. Improvement of this kind compounds quietly, year after year.',
        ],
      },
    ],
  },
  {
    slug: 'how-much-does-a-fractional-cfo-cost',
    category: 'CFO Services',
    accent: '#1B4D45',
    title: 'How Much Does a Fractional CFO Cost in 2026?',
    description:
      'What a fractional CFO costs in 2026 by the hour and by the month, what moves the price, and how it compares with hiring a full-time CFO.',
    minutes: 6,
    related: 'cfo',
    relatedLabel: 'Explore Perdura CFO services',
    published: '2026-12-29',
    takeaways: [
      'A fractional CFO in the United States usually costs $3,000 to $12,000 a month, or roughly $150 to $450 an hour.',
      'Most small and mid-sized companies pay $5,000 to $7,500 a month for ongoing work.',
      'Hours, the state of the books, and complexity move the price more than anything else.',
      'Once you need a CFO more than two to three days every week, a full-time hire costs about the same.',
    ],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'A fractional CFO in the United States usually costs between $3,000 and $12,000 a month in 2026, or roughly $150 to $450 an hour. Most small and mid-sized companies land between $5,000 and $7,500 a month for ongoing work. The price depends mostly on how many hours you need and how complicated your finances are.',
        ],
      },
      {
        heading: 'What published 2026 rates show',
        paragraphs: [
          'The figures below come from four published 2026 rate guides. They differ because they measure different things: marketplaces report what independent CFOs list, and firms report what they charge for a packaged service.',
        ],
        table: {
          head: ['Source', 'Hourly rate', 'Monthly cost'],
          rows: [
            ['GoFractional rate benchmarks', '$125 to $225 for the middle half of rates, $179 average', '$6,500 to $11,700 at 13 hours a week'],
            ['OpsFi 2026 pricing guide', '$200 to $350 for most experienced CFOs', '$5,000 to $7,500 most common'],
            ['FractionalCXO cost guide', '$200 to $450', '$3,000 to $12,000'],
            ['Spectrum Careers', '$150 to $450', '$3,000 to $12,000'],
          ],
        },
        note: 'These are market rates published by other firms. They are not Perdura prices.',
      },
      {
        heading: 'What you get at each level',
        paragraphs: [
          'Fractional CFO work is usually sold as a monthly retainer sized to the hours involved, with larger one-time projects priced separately.',
        ],
        table: {
          head: ['Level', 'Typical monthly cost', 'Hours a month', 'What it covers'],
          rows: [
            ['Advisory only', '$2,000 to $4,000', '4 to 8', 'A monthly review, a sounding board, lender or board preparation'],
            ['Standard retainer', '$5,000 to $8,000', '10 to 15', 'Forecasting, cash management, monthly reporting, key metrics'],
            ['Growth stage', '$8,000 to $12,000', '15 to 25', 'The above plus pricing, hiring plans, and financing work'],
            ['Fundraise or sale project', '$15,000 to $40,000 per project', 'Fixed fee', 'A raise, a refinancing, or preparation for a sale'],
          ],
        },
        note: 'Levels and ranges are from the FractionalCXO cost guide.',
      },
      {
        heading: 'What moves the price',
        paragraphs: ['Five things explain most of the difference between a low quote and a high one.'],
        steps: [
          'Hours. This is the largest factor. A CFO who joins one meeting a month costs far less than one who runs your weekly cash call.',
          'The state of the books. If the bookkeeping is behind or unreliable, the first months cost more because the numbers have to be fixed before they can be used.',
          'Complexity. Several entities, inventory, debt covenants, or outside investors all add work.',
          'Transactions. Raising capital, refinancing, or selling the company is usually priced as a separate project.',
          'Experience. A CFO who has taken companies through a sale or a raise charges more than a generalist.',
        ],
      },
      {
        heading: 'Fractional or full-time?',
        paragraphs: [
          'OpsFi puts the full cost of a full-time CFO, once bonus, equity, benefits, and recruiting are included, at $350,000 to $500,000 or more a year. A fractional CFO at $6,000 a month costs $72,000 a year.',
          'The fractional route stops making sense once you need the person more than about two to three days every week. At that point a full-time hire costs about the same and gives you more. Until then, a fractional CFO gives a growing company senior judgment at a fraction of the cost.',
        ],
      },
      {
        heading: 'How to compare quotes',
        paragraphs: [
          'Ask each firm the same questions. How many hours are included each month? Who does the work, the senior CFO or a junior analyst? What will you receive every month: a forecast, a cash report, a board pack? Is cleanup of the books included or billed separately? What is the notice period?',
          'A lower monthly fee with few hours and no named deliverables is often the more expensive choice. Price the outcome you need, such as a reliable 13-week cash forecast or lender-ready reporting, and compare quotes against that.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does a fractional CFO cost per month?',
        a: 'Most published 2026 guides put it between $3,000 and $12,000 a month, with $5,000 to $7,500 the most common range for small and mid-sized companies.',
      },
      {
        q: 'What is the hourly rate for a fractional CFO?',
        a: 'Published 2026 rates run from about $150 to $450 an hour. One benchmark of listed rates shows an average of $179 and a middle range of $125 to $225.',
      },
      {
        q: 'Is a fractional CFO worth it for a company under $10 million in revenue?',
        a: 'It usually is when the company has outgrown a bookkeeper but cannot justify a full-time finance executive. The clearest signs are cash surprises, a lender or investor asking for forecasts, or an owner making pricing and hiring decisions without reliable numbers.',
      },
      {
        q: 'What is the difference between a fractional CFO and a bookkeeper or controller?',
        a: 'A bookkeeper records what happened. A controller makes sure the records are right and closes the month. A CFO uses the numbers to decide what to do next.',
      },
    ],
    sources: [
      { label: 'GoFractional: Fractional CFO cost and rates', url: 'https://www.gofractional.com/insights/rates/cfo' },
      { label: 'OpsFi: Fractional CFO cost in 2026', url: 'https://opsfi.co/insights/fractional-cfo-cost-when-to-hire' },
      { label: 'FractionalCXO: Fractional CFO cost guide', url: 'https://fractionalcxo.to/guides/fractional-cfo-cost-guide' },
      { label: 'Spectrum Careers: Fractional CFO cost vs full-time CFO salary', url: 'https://www.spectrumcareers.com/fractional-cfo-cost-vs-full-time-cfo-salary/' },
    ],
  },
  {
    slug: 'permanent-capital-vs-private-equity-vs-family-office',
    category: 'Capital',
    accent: '#2A3B4C',
    title: 'Permanent Capital vs Private Equity vs Family Office: Which Buyer Is Right for Your Business?',
    description:
      'How permanent capital, private equity, and family office buyers differ on holding period, debt, control, and what happens to your team after the sale.',
    minutes: 6,
    related: 'capital',
    relatedLabel: 'See how Perdura deploys permanent capital',
    published: '2026-12-29',
    takeaways: [
      'Private equity buys a business to sell it again, usually within a few years.',
      'A permanent capital buyer has no fund deadline and intends to keep the company.',
      'A family office invests one family\u2019s money and can behave like either.',
      'The right buyer depends on what you want for the company, your people, and your own role after closing.',
    ],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Private equity buys a business to sell it again, usually within a few years. A permanent capital buyer has no fund deadline and intends to hold. A family office invests one family\u2019s money and can go either way. The right buyer depends on what you want for the company, your people, and your own role after closing.',
        ],
      },
      {
        heading: 'The three buyers side by side',
        paragraphs: ['Each row describes the usual pattern. Individual firms vary, so confirm every point with the buyer in front of you.'],
        table: {
          head: ['', 'Private equity', 'Permanent capital', 'Family office'],
          rows: [
            ['Whose money', 'Outside investors in a fund', 'The buyer\u2019s own or long-term capital', 'One family\u2019s wealth'],
            ['Holding period', 'A few years, set by the fund\u2019s life', 'Open-ended', 'Varies by family'],
            ['Plan for the company', 'Grow, then sell', 'Own and operate', 'Varies'],
            ['Use of debt', 'Often significant', 'Usually modest', 'Usually modest'],
            ['Pace of change after closing', 'Fast', 'Gradual', 'Varies'],
            ['Your role after the sale', 'Often stays through the next sale, with rolled equity', 'Flexible, from full exit to staying on', 'Flexible'],
            ['A second sale', 'Expected', 'Not planned', 'Possible'],
          ],
        },
      },
      {
        heading: 'Private equity',
        paragraphs: [
          'A private equity firm raises a fund from outside investors and has to return their money within the fund\u2019s life. That deadline shapes everything. The firm buys, pushes for growth, and sells again. Sellers often keep a minority stake and take part in the second sale, which can pay well. The trade-off is that the company will be sold again, and the next owner is unknown.',
          'Private equity fits an owner who wants the highest price, is comfortable with debt on the business, and is willing to work toward a second sale.',
        ],
      },
      {
        heading: 'Permanent capital',
        paragraphs: [
          'A permanent capital buyer is not working against a fund deadline. It buys with the intention of holding, so decisions are made for the long run and not for an exit. Debt is usually lower and change after closing is usually slower. The price may not be the highest offer on the table, because the buyer is not underwriting a quick resale.',
          'Permanent capital fits an owner who cares what happens to employees, customers, and the company name, and who would rather sell once than twice.',
        ],
      },
      {
        heading: 'Family office',
        paragraphs: [
          'A family office invests a single family\u2019s money. Some behave like private equity and some behave like permanent owners. They can be flexible on structure and patient on timing, but experience running companies varies widely. Ask how many businesses the family has bought and who will actually work with you after closing.',
          'A family office fits an owner who finds a family whose intentions match their own and who has checked how the family\u2019s earlier purchases turned out.',
        ],
      },
      {
        heading: 'Six questions to ask any buyer',
        paragraphs: ['The answers tell you more than the label a buyer puts on itself.'],
        steps: [
          'Where does your money come from, and when does it have to be returned?',
          'How long have you held the companies you bought, and have you sold any?',
          'How much debt will you put on my business?',
          'Who makes decisions after closing, and how often will I hear from them?',
          'What happened to the management team in your last three purchases?',
          'Can I speak with two owners who sold to you?',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the difference between permanent capital and private equity?',
        a: 'Private equity invests from a fund with a fixed life and plans to sell each company. Permanent capital has no fund deadline and plans to keep the company.',
      },
      {
        q: 'Do permanent capital buyers pay less than private equity?',
        a: 'Sometimes. A buyer who plans to resell with heavy debt can often bid more. Sellers who choose permanent capital are usually weighing price against certainty, lower debt, and what happens to their people.',
      },
      {
        q: 'Is a family office a good buyer for a small business?',
        a: 'It can be. The answer depends on the particular family, so check their record on earlier purchases and who you will work with day to day.',
      },
      {
        q: 'Can I keep working in the business after I sell?',
        a: 'With most buyers, yes. Agree on your role, your pay, and how long you will stay before you sign.',
      },
    ],
  },
  {
    slug: 'custom-platform-vs-off-the-shelf-software',
    category: 'Platforms',
    accent: '#9E6330',
    title: 'Custom Platform or Off-the-Shelf Software: When Does Building Your Own Pay Off?',
    description:
      'What custom software costs in 2026, how it compares with subscriptions over five years, and the signs that building your own platform is worth it.',
    minutes: 6,
    related: 'projects',
    relatedLabel: 'See the platforms Perdura has built',
    published: '2026-12-29',
    takeaways: [
      'Buy off-the-shelf software when your process looks like everyone else\u2019s.',
      'Build when the process sets your business apart, or when you pay people to work around software that does not fit.',
      'A focused internal tool costs about $25,000 to $75,000. A full custom operations system costs $150,000 to $500,000 or more.',
      'Compare total cost over five years, including upkeep of 15% to 25% of the build cost each year.',
    ],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Buy off-the-shelf software when your process looks like everyone else\u2019s. Build a custom platform when the process is what sets your business apart, or when you are paying people to work around software that does not fit. Custom costs more at the start and can cost less over five years once subscriptions and workarounds are counted.',
        ],
      },
      {
        heading: 'Cost and time side by side',
        paragraphs: [
          'Clutch\u2019s project data, as cited by Keyhole Software, puts the average custom software project at $132,480 over about 13 months. The ranges below are for US projects in 2026.',
        ],
        table: {
          head: ['', 'Off-the-shelf', 'Custom platform'],
          rows: [
            ['Upfront cost', 'Low', '$25,000 to $75,000 for a focused internal tool; $150,000 to $500,000 or more for a full operations system'],
            ['Ongoing cost', 'A subscription that grows with users and modules', 'Upkeep of about 15% to 25% of the build cost each year'],
            ['Time to start using it', 'Days to weeks', '2 to 4 months for a focused tool; 9 to 18 months for a full system'],
            ['Fit to your process', 'You adapt to the software', 'The software is built around you'],
            ['Ownership', 'You rent it', 'You own it'],
            ['Main risk', 'Price rises, limits, a vendor that changes direction', 'A project that runs over, or a builder who disappears'],
          ],
        },
        note: 'Cost and timeline ranges are from GoTech Solutions\u2019 2026 US guide and Keyhole Software\u2019s 2026 benchmarks.',
      },
      {
        heading: 'Run the five-year math',
        paragraphs: [
          'Compare total cost over five years, not the first invoice. For a subscription, add the yearly fee, the add-on modules, and the staff hours spent on workarounds and re-keying data between systems. For a custom build, add the build cost and the yearly upkeep.',
          'Here is an illustration. A $200,000 build with 20% yearly upkeep from the second year costs about $360,000 over five years. A subscription would have to cost about $72,000 a year, all in, to match that. Kanopy Labs notes that a mid-market NetSuite subscription starts near $50,000 a year and often passes $200,000 in total by year three once modules and users are added.',
        ],
      },
      {
        heading: 'Signs that building pays off',
        paragraphs: ['The more of these that apply, the stronger the case for a custom platform.'],
        steps: [
          'Your team keeps the real process in spreadsheets next to the software you pay for.',
          'You pay for three or more tools that do not talk to each other, and someone moves data between them by hand.',
          'Subscription costs rise every time you add a person or a location.',
          'The way you quote, schedule, underwrite, or serve customers is a competitive advantage that generic software flattens.',
          'Customers or partners need to log in and see their own information.',
          'You could sell access to the platform to others in your industry.',
        ],
      },
      {
        heading: 'Signs you should buy',
        paragraphs: [
          'Buy when the process is standard, such as payroll, general accounting, or email. Buy when only a handful of people will use it, when the process is still changing every month, or when you need it working next week. In each of these cases a subscription is cheaper and faster, and nothing about your business is lost by using the same tool as everyone else.',
        ],
      },
      {
        heading: 'The middle path',
        paragraphs: [
          'Most companies should do both. Keep standard software for standard work, and build one focused platform for the single workflow that standard software handles badly. Start with the smallest version that removes the worst workaround, use it for a few months, then extend it.',
          'Perdura Capital has built more than 75 custom platforms, ERPs, and dashboards across finance, lending, real estate, and logistics, including PerduraCFO, PerduraCEO, Perdura Intelligence, and Distress Radar. Most of them began as one narrow tool for one costly workaround.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does custom software cost for a mid-sized business?',
        a: 'Published 2026 guides put a focused internal tool at $25,000 to $75,000 and a full custom operations system at $150,000 to $500,000 or more. The average project in Clutch\u2019s data is about $132,000.',
      },
      {
        q: 'How long does it take to build custom software?',
        a: 'A focused tool takes about 2 to 4 months. A system that runs a whole operation takes 9 to 18 months and is usually delivered in stages.',
      },
      {
        q: 'Is custom software cheaper than a subscription in the long run?',
        a: 'It can be, once subscription fees, add-ons, and workaround labor pass the cost of the build plus upkeep. Run the five-year comparison with your own numbers.',
      },
      {
        q: 'What does custom software cost to maintain?',
        a: 'Plan for about 15% to 25% of the build cost each year.',
      },
    ],
    sources: [
      { label: 'GoTech Solutions: Custom software development cost in 2026', url: 'https://gotechsolutions.co/blog/custom-software-development-cost/' },
      { label: 'Keyhole Software: Custom software development cost, 2026 benchmarks', url: 'https://keyholesoftware.com/cost-custom-software-development/' },
      { label: 'Kanopy Labs: How much does it cost to build a custom ERP system in 2026?', url: 'https://kanopylabs.com/blog/how-much-does-it-cost-to-build-a-custom-erp-system' },
    ],
  },
  {
    slug: 'how-much-does-ai-consulting-cost',
    category: 'AI Advisory',
    accent: '#255387',
    title: 'How Much Does AI Consulting Cost for a Mid-Sized Company?',
    description:
      'What AI consulting costs in 2026 by the hour, by the project, and by the month, what drives the price, and how to budget a first project.',
    minutes: 6,
    related: 'ai',
    relatedLabel: 'Explore Perdura AI Advisory',
    published: '2026-12-29',
    takeaways: [
      'Most AI consultants who work with small and mid-sized US companies charge $100 to $350 an hour.',
      'An assessment and roadmap usually costs $5,000 to $40,000 as a fixed fee.',
      'Ongoing advisory runs about $1,500 to $8,000 a month.',
      'No independent survey of these prices exists, so treat published ranges as asking prices.',
    ],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Most AI consultants who work with small and mid-sized US companies charge $100 to $350 an hour in 2026. An assessment and roadmap usually costs $5,000 to $40,000 as a fixed fee. Ongoing advisory runs about $1,500 to $8,000 a month. Large national firms charge more, often $400 an hour and up.',
          'There is no independent survey of AI consulting prices. These figures are the ranges that consulting firms publish themselves, so treat them as asking prices.',
        ],
      },
      {
        heading: 'Published 2026 ranges by type of work',
        paragraphs: ['The table gathers the ranges from four published 2026 pricing guides.'],
        table: {
          head: ['What you are buying', 'Typical range', 'Source'],
          rows: [
            ['Hourly advice, independent or small firm', '$100 to $350 an hour', 'NextGen Code, David Bitton'],
            ['Hourly advice, large firm', '$250 to $500 or more an hour', 'David Bitton'],
            ['Assessment and roadmap, fixed fee', '$5,000 to $25,000, up to $40,000 for wider scope', 'Thanexa Solutions, NextGen Code'],
            ['Advisory retainer', '$1,500 to $8,000 a month', 'NextGen Code, OperatorZero, Thanexa Solutions'],
            ['Build and support retainer', '$5,000 to $20,000 a month', 'NextGen Code'],
            ['Custom AI application', '$1,500 for one automation to $250,000 or more', 'NextGen Code'],
          ],
        },
        note: 'These are market rates published by other firms. They are not Perdura prices. As one more reference point, the US government\u2019s contract rate database lists AI consultant job titles at $119.65 to $293.48 an hour, as reported by David Bitton in November 2026.',
      },
      {
        heading: 'Three ways it is priced',
        paragraphs: ['The pricing model decides who carries the risk if the work takes longer than planned.'],
        table: {
          head: ['Model', 'Best for', 'Watch out for'],
          rows: [
            ['Hourly', 'Short advice, second opinions, small fixes', 'Open-ended bills. Ask for a cap.'],
            ['Fixed fee', 'An assessment, a roadmap, or one defined build', 'Vague scope. Get the deliverables in writing.'],
            ['Monthly retainer', 'Ongoing improvement after the first project', 'Paying for idle hours. Review it every quarter.'],
          ],
        },
      },
      {
        heading: 'What moves the price',
        paragraphs: ['Scope matters more than the hourly rate.'],
        steps: [
          'Scope. One workflow costs far less than a company-wide program.',
          'The state of your data. Clean, connected data makes everything cheaper. Scattered spreadsheets add weeks.',
          'The number of systems. Each system the work has to connect to adds cost.',
          'Advice or build. A consultant who only advises costs less than one who also builds and supports what they recommend.',
          'Firm size. Large firms charge more for the same hour.',
        ],
      },
      {
        heading: 'Costs people forget',
        paragraphs: [
          'The consultant\u2019s fee is only part of the budget. Your own team will spend time on interviews, testing, and review. People need training before they will use what was built. The AI tools themselves are billed by usage, so there is a running cost every month. And the system needs upkeep as your process and the tools change.',
        ],
      },
      {
        heading: 'How to budget a first project',
        paragraphs: ['Work backward from the saving, not forward from a quote.'],
        steps: [
          'Pick one workflow where time or money is clearly being lost.',
          'Estimate the yearly saving in hours and dollars.',
          'Set a payback target. Twelve to eighteen months is a common choice.',
          'Multiply the yearly saving by the payback period in years. A workflow that saves $40,000 a year with an 18-month target supports a budget of about $60,000.',
          'Ask for a fixed price or a not-to-exceed cap once the scope is written down.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does an AI consultant charge per hour?',
        a: 'Published 2026 guides put independent consultants and small firms at $100 to $350 an hour and large firms at $250 to $500 or more.',
      },
      {
        q: 'How much does an AI strategy assessment cost?',
        a: 'Usually $5,000 to $25,000 as a fixed fee for a small or mid-sized company, and up to about $40,000 when several departments are covered.',
      },
      {
        q: 'Is it cheaper to pay hourly or a fixed fee?',
        a: 'Hourly suits short, open-ended advice. For a defined piece of work, a fixed fee or a capped price protects your budget.',
      },
      {
        q: 'Do we need a consultant, or can we do this ourselves?',
        a: 'Many teams can start on their own with off-the-shelf AI tools. A consultant earns the fee when the work touches several systems, sensitive data, or a process the business depends on.',
      },
    ],
    sources: [
      { label: 'NextGen Code: AI consulting cost in 2026', url: 'https://nextgencode.com/journal/ai-consulting-cost' },
      { label: 'David Bitton: AI consulting rates in 2026', url: 'https://www.davidmbitton.com/blog/ai-consulting-rates/' },
      { label: 'Thanexa Solutions: AI consulting cost in 2026', url: 'https://www.thanexasolutions.com/blog/ai-consulting-cost-2026' },
      { label: 'OperatorZero: AI consultant cost 2026', url: 'https://operatorzero.ai/ai-consultant-cost' },
      { label: 'Skill Mammoth: AI consulting for small business (2026)', url: 'https://skillmammoth.com/blog/ai-consulting-for-small-business' },
    ],
  },
  {
    slug: 'how-to-build-a-13-week-cash-flow-forecast',
    category: 'CFO Services',
    accent: '#1B4D45',
    title: 'How to Build a 13-Week Cash Flow Forecast',
    description:
      'A step-by-step guide to building a 13-week cash flow forecast: what goes in it, a worked example, and the mistakes that make it wrong.',
    minutes: 6,
    related: 'cfo',
    relatedLabel: 'Explore Perdura CFO services',
    published: '2026-12-29',
    takeaways: [
      'A 13-week cash flow forecast projects the cash coming into and going out of your bank accounts, week by week, for the next quarter.',
      'Build it from the bank balance, receivables, and payables, not from the income statement.',
      'Forecast when customers actually pay, not when their invoices say they should.',
      'Update it every week. The value is in comparing the forecast with what happened.',
    ],
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'A 13-week cash flow forecast is a week-by-week projection of the cash coming into and going out of your bank accounts over the next quarter. You build it from your bank balance, what customers owe you, and what you owe, and you update it every week. Its job is to show a cash shortfall weeks before it happens.',
          'Thirteen weeks is one quarter. It is long enough to see a problem coming and act on it, and short enough that the numbers rest on real invoices and bills and not on guesses. Lenders commonly ask for one when a business is under pressure or borrowing against receivables.',
        ],
      },
      {
        heading: 'What you need before you start',
        paragraphs: [
          'Gather seven things: today\u2019s balance in every bank account, your receivables aging report, your payables aging report, payroll dates and amounts, the dates of loan, lease, and rent payments, tax due dates, and any large one-time items you know are coming.',
        ],
      },
      {
        heading: 'Eight steps to build it',
        paragraphs: ['A single spreadsheet is enough.'],
        steps: [
          'Set up the grid. Thirteen columns, one per week. Rows for opening cash, each type of receipt, each type of payment, net change, and closing cash.',
          'Enter opening cash. Use the actual bank balance, not the accounting balance.',
          'Forecast receipts. Go through receivables customer by customer and place each invoice in the week you expect the cash, based on how that customer actually pays. Then add expected new sales.',
          'Enter payroll. Put each pay run in its week, including payroll taxes and benefits.',
          'Enter fixed payments. Rent, loan payments, leases, insurance, and subscriptions go in the weeks they leave the account.',
          'Enter vendor payments. Place payables in the week you will actually pay them.',
          'Add taxes and one-time items. Sales tax, estimated income tax, equipment, annual renewals, and owner distributions.',
          'Calculate. Opening cash plus receipts minus payments gives closing cash. Each week\u2019s closing cash is the next week\u2019s opening cash.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: ['The figures are illustrative and shown in thousands of dollars. Payments are in parentheses.'],
        table: {
          head: ['', 'Week 1', 'Week 2', 'Week 3', 'Week 4'],
          rows: [
            ['Opening cash', '250', '305', '270', '330'],
            ['Customer receipts', '120', '90', '110', '70'],
            ['Payroll', '0', '(85)', '0', '(85)'],
            ['Vendors', '(45)', '(40)', '(50)', '(40)'],
            ['Rent, debt, and tax', '(20)', '0', '0', '(60)'],
            ['Net change', '55', '(35)', '60', '(115)'],
            ['Closing cash', '305', '270', '330', '215'],
          ],
        },
        note: 'Week 4 is the one to notice. Payroll and a tax payment land in the same week that receipts dip, and cash falls by $115,000. Seeing that three weeks ahead gives you time to chase a receivable or move a vendor payment.',
      },
      {
        heading: 'Run it every week',
        paragraphs: ['The forecast earns its keep in the weekly review.'],
        steps: [
          'Replace last week\u2019s forecast with what actually happened.',
          'Compare the two and find out why they differed.',
          'Add a new week at the end so the forecast always looks 13 weeks out.',
          'Set a minimum cash level. Any week that falls below it needs a decision now.',
        ],
      },
      {
        heading: 'Mistakes that make the forecast wrong',
        paragraphs: [
          'The most common mistake is using invoice terms in place of real payment behavior. If a customer pays in 52 days, forecast 52 days. The second is building the forecast from the income statement. Profit is not cash, so build it from the bank balance, receivables, and payables.',
          'Irregular items cause most surprises, so do not forget taxes, insurance, and annual renewals. Do not build it once and leave it. And do not make it too detailed: fifteen to twenty-five rows is enough for most companies.',
        ],
      },
      {
        heading: 'When to get help',
        paragraphs: [
          'Most owners can build a first version in a spreadsheet in an afternoon. Help is worth paying for when the business has several entities, when a lender wants the forecast in a set format, or when cash is tight enough that an error would be costly. This is core work for a fractional CFO.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is a 13-week cash flow forecast?',
        a: 'It is a weekly projection of cash receipts and payments for the next quarter, built from the bank balance, receivables, and payables and updated every week.',
      },
      {
        q: 'Why 13 weeks and not 12 months?',
        a: 'A 12-month forecast is built on assumptions and is used for planning. A 13-week forecast is built on real invoices and bills and is used to manage cash.',
      },
      {
        q: 'How often should a 13-week cash flow forecast be updated?',
        a: 'Weekly. Replace the past week with actual figures and add a new week at the end.',
      },
      {
        q: 'Can I build a 13-week cash flow forecast in Excel?',
        a: 'Yes. A single spreadsheet with thirteen weekly columns is enough for most companies.',
      },
      {
        q: 'What is the difference between a cash flow forecast and a budget?',
        a: 'A budget is a plan for revenue and expenses, usually by month for a year. A cash flow forecast shows when money actually arrives and leaves.',
      },
    ],
  },
];
