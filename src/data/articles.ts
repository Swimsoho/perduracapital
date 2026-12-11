// Long-form Resources content. Plain data (no React) so vite.config can also
// write each article into its own static HTML page for search engines.

export interface Article {
  slug: string;
  category: 'Capital' | 'Equity' | 'Real Estate' | 'Lending' | 'AI Advisory' | 'CFO Services' | 'Industry';
  accent: string;
  title: string;
  description: string;
  minutes: number;
  // Internal page this article supports, and the label of the link to it.
  related: 'capital' | 'ai' | 'cfo';
  relatedLabel: string;
  takeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const ARTICLES_PUBLISHED = '2026-12-11';

export const ARTICLES: Article[] = [
  {
    slug: 'what-is-permanent-capital',
    category: 'Capital',
    accent: '#2A3B4C',
    title: 'What Is Permanent Capital? How It Differs From Traditional Private Equity',
    description:
      'Permanent capital has no fund clock and no forced exit. Learn how it works, how it differs from a traditional private equity fund, and which businesses it suits.',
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
    related: 'capital',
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
    related: 'capital',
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
];

const escapeHtml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Static HTML for the build: gives crawlers the full article before JavaScript runs.
export const articleHtml = (a: Article) =>
  `<article><h1>${escapeHtml(a.title)}</h1><p>${escapeHtml(a.description)}</p>` +
  a.sections
    .map(
      (s) =>
        `<h2>${escapeHtml(s.heading)}</h2>` +
        s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join(''),
    )
    .join('') +
  `</article>`;
