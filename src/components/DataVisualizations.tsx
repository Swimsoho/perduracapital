import { useState } from 'react';

const HORIZON_DATA = [
  { year: 0, perdura: 1.0, traditional: 1.0, note: 'Initial Acquisition Baseline ($10M Enterprise Value)' },
  { year: 5, perdura: 1.62, traditional: 1.48, note: 'Year 5: First PE fund exit fees, debt refinance & leadership disruption' },
  { year: 10, perdura: 2.65, traditional: 1.92, note: 'Year 10: Perdura operational compounding pulls ahead without exit drag' },
  { year: 15, perdura: 4.18, traditional: 2.48, note: 'Year 15: Third-cycle PE recapitalization vs. uninterrupted reinvestment' },
  { year: 20, perdura: 6.45, traditional: 3.12, note: 'Year 20: Multi-decade compounding builds 2×+ enduring equity value' },
  { year: 25, perdura: 9.85, traditional: 3.84, note: 'Year 25: Generational enterprise resilience and sustained cash yield' },
];

export function CompoundingHorizonChart() {
  const [selectedIdx, setSelectedIdx] = useState(4);
  const active = HORIZON_DATA[selectedIdx];

  const width = 560;
  const height = 230;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxY = 10.5;
  const xFor = (i: number) => padL + (i / (HORIZON_DATA.length - 1)) * plotW;
  const yFor = (val: number) => padT + plotH - (val / maxY) * plotH;

  const perduraPath = HORIZON_DATA.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(d.perdura).toFixed(1)}`
  ).join(' ');

  const perduraArea = `${perduraPath} L ${xFor(HORIZON_DATA.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${xFor(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const traditionalPath = HORIZON_DATA.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(d.traditional).toFixed(1)}`
  ).join(' ');

  return (
    <div className="bg-white border border-[#D8D1C5] border-t-2 border-t-[#9E6330] rounded-sm p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#ECE7DC]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9E6330]">
            Compounding Horizon Model
          </p>
          <h3 className="font-editorial text-2xl font-semibold text-[#192736] mt-0.5">
            Permanent Capital vs. Short-Term Exit Cycles
          </h3>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1B4D45]">
            <span className="w-3 h-0.5 bg-[#1B4D45] inline-block" />
            Perdura Permanent Hold
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#64748B]">
            <span className="w-3 h-0.5 bg-[#64748B] border-b border-dashed inline-block" />
            5-Yr Exit Cycle (Net)
          </span>
        </div>
      </div>

      {/* Interactive Year Selector */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {HORIZON_DATA.map((pt, idx) => (
          <button
            key={pt.year}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`px-3 py-1 text-xs font-mono rounded-sm border transition-colors cursor-pointer tabular-nums ${
              selectedIdx === idx
                ? 'bg-[#2A3B4C] text-[#FAF8F4] border-[#2A3B4C]'
                : 'bg-[#F4F1EA] text-[#384C60] border-[#D8D1C5] hover:border-[#2A3B4C]'
            }`}
          >
            Yr {pt.year}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label="25-year compounding comparison chart between Perdura Permanent Capital and 5-year private equity exit cycles"
      >
        <defs>
          <linearGradient id="perduraFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B4D45" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1B4D45" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines */}
        {[2, 4, 6, 8, 10].map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#ECE7DC" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#64748B] text-[10px] font-mono"
              >
                {tick}×
              </text>
            </g>
          );
        })}

        {/* Area & Lines */}
        <path d={perduraArea} fill="url(#perduraFill)" />
        <path
          d={traditionalPath}
          fill="none"
          stroke="#64748B"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path d={perduraPath} fill="none" stroke="#1B4D45" strokeWidth="2.5" />

        {/* Selected Year Vertical Guide */}
        <line
          x1={xFor(selectedIdx)}
          y1={padT}
          x2={xFor(selectedIdx)}
          y2={padT + plotH}
          stroke="#9E6330"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Points */}
        {HORIZON_DATA.map((pt, i) => (
          <g key={pt.year} onClick={() => setSelectedIdx(i)} className="cursor-pointer">
            <circle
              cx={xFor(i)}
              cy={yFor(pt.traditional)}
              r={i === selectedIdx ? 5 : 3.5}
              fill={i === selectedIdx ? '#64748B' : '#FFFFFF'}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <circle
              cx={xFor(i)}
              cy={yFor(pt.perdura)}
              r={i === selectedIdx ? 6 : 4}
              fill={i === selectedIdx ? '#9E6330' : '#1B4D45'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text
              x={xFor(i)}
              y={height - 10}
              textAnchor="middle"
              className={`text-[10px] font-mono ${
                i === selectedIdx ? 'fill-[#192736] font-semibold' : 'fill-[#64748B]'
              }`}
            >
              Yr {pt.year}
            </text>
          </g>
        ))}
      </svg>

      {/* Active Milestone Readout */}
      <div className="mt-4 pt-4 border-t border-[#ECE7DC] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 flex items-center gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#526071]">Perdura Hold</div>
            <div className="font-mono text-xl font-semibold text-[#1B4D45] tabular-nums">
              {active.perdura.toFixed(2)}×
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#526071]">Flip Cycle</div>
            <div className="font-mono text-xl font-semibold text-[#64748B] tabular-nums">
              {active.traditional.toFixed(2)}×
            </div>
          </div>
        </div>
        <p className="sm:col-span-7 text-xs text-[#4A5568] leading-relaxed">
          {active.note}. Illustrative model assuming 10% net operational compounding without 5-year
          transaction friction.
        </p>
      </div>
    </div>
  );
}

const AI_WORKFLOW_BENCHMARKS = [
  {
    name: 'Back-Office Document Processing',
    baselineHrs: 100,
    aiPilotHrs: 45,
    reductionLabel: '-55% Cycle Time',
    color: 'bg-[#255387]',
  },
  {
    name: 'Monthly Management Reporting',
    baselineHrs: 100,
    aiPilotHrs: 58,
    reductionLabel: '-42% Prep Time',
    color: 'bg-[#1B4D45]',
  },
  {
    name: 'Repetitive Service Triage & Drafting',
    baselineHrs: 100,
    aiPilotHrs: 38,
    reductionLabel: '2.6× Faster Response',
    color: 'bg-[#9E6330]',
  },
  {
    name: 'AP Invoice Coding & Exceptions',
    baselineHrs: 100,
    aiPilotHrs: 48,
    reductionLabel: '-52% Manual Touch',
    color: 'bg-[#2A3B4C]',
  },
];

export function AiImpactComparisonChart() {
  return (
    <div className="bg-white border border-[#D8D1C5] border-t-2 border-t-[#255387] rounded-sm p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#ECE7DC]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#255387]">
            Pilot Benchmark Visualization
          </p>
          <h3 className="font-editorial text-2xl font-semibold text-[#192736] mt-0.5">
            Pre-Pilot Manual Baseline vs. Governed AI Workflow Effort
          </h3>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#64748B]">
            <span className="w-3 h-2 bg-[#E5E0D6] inline-block rounded-[1px]" />
            Manual Baseline (100%)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#192736] font-medium">
            <span className="w-3 h-2 bg-[#255387] inline-block rounded-[1px]" />
            Post-Pilot Effort
          </span>
        </div>
      </div>

      <div className="space-y-5">
        {AI_WORKFLOW_BENCHMARKS.map((item) => (
          <div key={item.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-medium text-[#192736]">{item.name}</span>
              <span className="font-mono font-semibold text-[#1B4D45] tabular-nums">
                {item.reductionLabel}
              </span>
            </div>
            <div className="relative h-6 w-full bg-[#EFECE5] rounded-sm overflow-hidden">
              <div
                className={`h-full ${item.color} transition-all duration-300 flex items-center justify-end pr-2.5`}
                style={{ width: `${item.aiPilotHrs}%` }}
              >
                <span className="font-mono text-[11px] font-medium text-white tabular-nums">
                  {item.aiPilotHrs}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#526071] mt-6 pt-4 border-t border-[#ECE7DC]">
        Illustrative operational workload reduction measured 30–90 days post-pilot launch with
        human-in-the-loop review controls active.
      </p>
    </div>
  );
}

interface CfoTrendChartProps {
  scenarioId: 'base' | 'growth' | 'conservative';
}

const CFO_MONTHLY_SERIES: Record<
  'base' | 'growth' | 'conservative',
  { month: string; rev: number; gp: number; ebitdaMargin: number }[]
> = {
  base: [
    { month: 'Jul', rev: 1.92, gp: 0.83, ebitdaMargin: 15.2 },
    { month: 'Aug', rev: 1.98, gp: 0.86, ebitdaMargin: 15.8 },
    { month: 'Sep', rev: 2.04, gp: 0.89, ebitdaMargin: 16.1 },
    { month: 'Oct', rev: 2.08, gp: 0.91, ebitdaMargin: 16.4 },
    { month: 'Nov', rev: 2.11, gp: 0.93, ebitdaMargin: 16.7 },
    { month: 'Dec', rev: 2.14, gp: 0.95, ebitdaMargin: 16.9 },
  ],
  growth: [
    { month: 'Jul', rev: 2.05, gp: 0.94, ebitdaMargin: 16.5 },
    { month: 'Aug', rev: 2.14, gp: 0.99, ebitdaMargin: 17.2 },
    { month: 'Sep', rev: 2.22, gp: 1.04, ebitdaMargin: 17.8 },
    { month: 'Oct', rev: 2.31, gp: 1.09, ebitdaMargin: 18.4 },
    { month: 'Nov', rev: 2.38, gp: 1.13, ebitdaMargin: 18.8 },
    { month: 'Dec', rev: 2.45, gp: 1.17, ebitdaMargin: 19.1 },
  ],
  conservative: [
    { month: 'Jul', rev: 1.94, gp: 0.82, ebitdaMargin: 14.8 },
    { month: 'Aug', rev: 1.89, gp: 0.79, ebitdaMargin: 14.2 },
    { month: 'Sep', rev: 1.84, gp: 0.76, ebitdaMargin: 13.7 },
    { month: 'Oct', rev: 1.81, gp: 0.75, ebitdaMargin: 13.5 },
    { month: 'Nov', rev: 1.78, gp: 0.74, ebitdaMargin: 13.3 },
    { month: 'Dec', rev: 1.77, gp: 0.73, ebitdaMargin: 13.2 },
  ],
};

export function CfoTrendChart({ scenarioId }: CfoTrendChartProps) {
  const series = CFO_MONTHLY_SERIES[scenarioId];
  const width = 540;
  const height = 210;
  const padL = 40;
  const padR = 40;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxRev = 2.7;

  const bandW = plotW / series.length;
  const yRev = (v: number) => padT + plotH - (v / maxRev) * plotH;
  const yMargin = (m: number) => padT + plotH - ((m - 10) / 12) * plotH;

  const marginLine = series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${(padL + i * bandW + bandW / 2).toFixed(1)} ${yMargin(pt.ebitdaMargin).toFixed(1)}`)
    .join(' ');

  return (
    <div className="bg-white border border-[#D8D1C5] rounded-sm p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ECE7DC]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#192736]">
          6-Month Revenue, Gross Profit &amp; EBITDA Margin Trend
        </span>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#384C60]">
            <span className="w-2.5 h-2.5 bg-[#384C60] inline-block rounded-[1px]" />
            Revenue ($M)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#1B4D45]">
            <span className="w-2.5 h-2.5 bg-[#1B4D45] inline-block rounded-[1px]" />
            Gross Profit ($M)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#9E6330]">
            <span className="w-3 h-0.5 bg-[#9E6330] inline-block" />
            EBITDA %
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label="6-month revenue, gross profit, and EBITDA margin trend"
      >
        {[0.5, 1.0, 1.5, 2.0, 2.5].map((tick) => {
          const y = yRev(tick);
          return (
            <g key={tick}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#EFECE5" strokeWidth="1" />
              <text x={padL - 6} y={y + 3} textAnchor="end" className="fill-[#64748B] text-[10px] font-mono">
                ${tick.toFixed(1)}
              </text>
            </g>
          );
        })}

        {series.map((pt, i) => {
          const cx = padL + i * bandW + bandW / 2;
          const barW = 16;
          return (
            <g key={pt.month}>
              <rect
                x={cx - barW - 1}
                y={yRev(pt.rev)}
                width={barW}
                height={padT + plotH - yRev(pt.rev)}
                fill="#384C60"
                rx="1"
              />
              <rect
                x={cx + 1}
                y={yRev(pt.gp)}
                width={barW}
                height={padT + plotH - yRev(pt.gp)}
                fill="#1B4D45"
                rx="1"
              />
              <text x={cx} y={height - 10} textAnchor="middle" className="fill-[#526071] text-[10px] font-mono">
                {pt.month}
              </text>
            </g>
          );
        })}

        <path d={marginLine} fill="none" stroke="#9E6330" strokeWidth="2.2" />
        {series.map((pt, i) => {
          const cx = padL + i * bandW + bandW / 2;
          const cy = yMargin(pt.ebitdaMargin);
          return (
            <g key={`${pt.month}-dot`}>
              <circle cx={cx} cy={cy} r="3.5" fill="#9E6330" stroke="#FFFFFF" strokeWidth="1.2" />
              <text x={cx} y={cy - 8} textAnchor="middle" className="fill-[#9E6330] text-[9px] font-mono font-medium">
                {pt.ebitdaMargin}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
