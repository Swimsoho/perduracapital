import {
  ArrowLeftRight, Banknote, BadgeCheck, Building2, ClipboardCheck, ClipboardList, Factory, FileCheck, FileText, HardHat,
  Handshake, KeyRound, Landmark, Layers, ListChecks, MessageSquareLock, Puzzle, RefreshCw, Scale, Search, ShieldCheck,
  Sprout, Store, Timer, TrendingUp, Truck, Users,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';

// Colour and illustration for the card grids on the Equity and Real Estate pages.
// The diagrams show ideas, not measured figures, so they carry no numbers.
export const CARD_COLORS = ['#2A3B4C', '#9E6330', '#1B4D45', '#255387'];
const GREY = '#B8B0A2';

// Soft tint for a card in the given colour; shared with the card grids on other pages.
export const cardTint = (color: string) => ({
  borderTopColor: color,
  background: `linear-gradient(160deg, color-mix(in srgb, ${color} 11%, white), white 65%)`,
});

type Visual = { caption: string; draw: (c: string) => ReactNode };

const VISUALS: Record<string, Visual> = {
  'Economies of scale': {
    caption: 'One company alone, and the same company inside a larger group.',
    draw: (c) => (
      <>
        <circle cx="42" cy="38" r="11" fill={GREY} />
        <text x="42" y="74" textAnchor="middle" fontSize="10" fill="#526071">Alone</text>
        <circle cx="168" cy="36" r="31" fill={c} fillOpacity="0.12" stroke={c} strokeWidth="1.5" />
        <circle cx="156" cy="28" r="11" fill={c} />
        {[[182, 26], [150, 50], [172, 50], [190, 44]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={c} fillOpacity="0.55" />
        ))}
        <text x="168" y="82" textAnchor="middle" fontSize="10" fill="#526071">In the group</text>
        <path d="M64 38 H122 M116 33 l6 5 -6 5" fill="none" stroke={GREY} strokeWidth="1.5" />
      </>
    ),
  },
  'Complementary businesses': {
    caption: 'Each addition connects to the businesses already in the group.',
    draw: (c) => (
      <>
        {[[60, 20], [60, 66], [120, 43]].map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2="188" y2="43" stroke={c} strokeWidth="1.5" strokeDasharray="4 3" />
        ))}
        <path d="M60 20 L120 43 L60 66 Z" fill="none" stroke={c} strokeWidth="1.5" />
        <circle cx="60" cy="20" r="9" fill={c} />
        <circle cx="60" cy="66" r="9" fill={c} />
        <circle cx="120" cy="43" r="9" fill={c} />
        <circle cx="188" cy="43" r="10" fill="white" stroke={c} strokeWidth="2" strokeDasharray="4 3" />
        <path d="M188 38 v10 M183 43 h10" stroke={c} strokeWidth="2" />
      </>
    ),
  },
  'Financial and operational expertise': {
    caption: 'What we put in place at every company.',
    draw: (c) => (
      <>
        {['Clear reporting', 'Cash forecasting', 'Practical systems'].map((label, i) => (
          <g key={label} transform={`translate(34 ${10 + i * 26})`}>
            <rect width="16" height="16" rx="2" fill={c} />
            <path d="M4 8.5 l3 3 5 -6" fill="none" stroke="white" strokeWidth="2" />
            <text x="26" y="12.5" fontSize="12" fill="#111E2E">{label}</text>
          </g>
        ))}
      </>
    ),
  },
  'Sustainable growth': {
    caption: 'Illustration: steady growth against growth bought with heavy debt.',
    draw: (c) => (
      <>
        <path d="M20 76 H222" stroke={GREY} strokeWidth="1" />
        <path d="M20 70 L52 44 L74 58 L104 22 L128 66 L156 40 L182 72 L222 56" fill="none" stroke={GREY} strokeWidth="2" strokeDasharray="5 4" />
        <path d="M20 70 C90 62 150 40 222 14" fill="none" stroke={c} strokeWidth="3" />
        <circle cx="222" cy="14" r="4" fill={c} />
        <text x="150" y="24" fontSize="10" fontWeight="700" fill={c}>Steady</text>
        <text x="112" y="86" fontSize="10" fill="#526071">Debt-fueled</text>
      </>
    ),
  },
};

const ICONS: Record<string, LucideIcon> = {
  'Economies of scale': Layers,
  'Complementary businesses': Puzzle,
  'Financial and operational expertise': ClipboardCheck,
  'Sustainable growth': Sprout,
  'Off-market deals': KeyRound,
  Lending: Landmark,
  'Co-GP partnerships': Handshake,
  Development: HardHat,
  'Property owners': Building2,
  'Sponsors and developers': Users,
  Borrowers: Banknote,
  'Buyers and investors': Search,
  'The right banks': Landmark,
  'A case a banker can approve': FileCheck,
  'Terms, not only the rate': ListChecks,
  'More than one offer': Scale,
  'SBA 7(a)': BadgeCheck,
  'SBA 504': Factory,
  'Using both': ArrowLeftRight,
  'What we do': ShieldCheck,
  'Growth and expansion': TrendingUp,
  'Buying a business or a partner’s share': Store,
  'Equipment and vehicles': Truck,
  'Owner-occupied real estate': Building2,
  'Refinancing and consolidation': RefreshCw,
  'Bridge and private credit': Timer,
  'A confidential conversation': MessageSquareLock,
  'Our assessment': ClipboardList,
  'The package': FileText,
  'Terms and closing': Handshake,
};

export function CardIcon({ title, color }: { title: string; color: string }) {
  const Icon = ICONS[title] ?? Layers;
  return (
    <span className="grid place-items-center w-11 h-11 rounded-sm shrink-0 text-white" style={{ backgroundColor: color }}>
      <Icon className="w-5 h-5" aria-hidden="true" />
    </span>
  );
}

export function CardVisual({ title, color }: { title: string; color: string }) {
  const v = VISUALS[title];
  if (!v) return null;
  return (
    <figure className="mt-5 pt-4 border-t" style={{ borderTopColor: `color-mix(in srgb, ${color} 25%, white)` }}>
      <svg viewBox="0 0 240 90" role="img" aria-label={v.caption} className="w-full max-w-[300px] h-auto">
        {v.draw(color)}
      </svg>
      <figcaption className="text-xs text-[#526071] mt-2">{v.caption}</figcaption>
    </figure>
  );
}
