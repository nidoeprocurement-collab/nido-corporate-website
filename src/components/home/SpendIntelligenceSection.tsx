import React, { useMemo, useState } from 'react';
import {
  BUDGET_PER_MONTH,
  SPEND_MONTHS,
  SPEND_PRODUCTS,
  SPEND_VENDORS,
  buildSpendCsv,
  computeQuoteOpportunity,
  computeSpendKpis,
  filterSpendRows,
  formatCompactInr,
  formatInr,
  type SpendBreakdownMode,
  type SpendClientFilter,
  type SpendDepartment,
  type SpendPeriodFilter,
} from '../../data/spendIntelligenceData';

type DashboardView = 'overview' | 'savings';

const ROYAL_SLICE_COLORS = ['#5B21B6', '#2B3FE8', '#0EA5E9', '#D4AF37'] as const;

interface DonutSlice {
  label: string;
  value: number;
  pct: number;
  detail: string;
  color: string;
}

interface RoyalDonutChartProps {
  ariaLabel: string;
  centerLabel: string;
  centerValue: string;
  slices: readonly DonutSlice[];
}

const RoyalDonutChart: React.FC<RoyalDonutChartProps> = ({
  ariaLabel,
  centerLabel,
  centerValue,
  slices,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const segments = slices.map((slice, index) => {
    const fraction = total > 0 ? slice.value / total : 0;
    const dashLength = fraction * circumference;
    const dashOffset = -cumulativeOffset;
    cumulativeOffset += dashLength;
    return {
      ...slice,
      index,
      dashLength,
      dashOffset,
    };
  });

  const activeSlice = hoveredIndex !== null ? segments[hoveredIndex] : null;

  return (
    <div className="flex flex-col min-[701px]:flex-row items-center gap-6">
      {/* SVG Donut / Pie */}
      <div className="relative h-[168px] w-[168px] shrink-0">
        <svg
          viewBox="0 0 140 140"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={ariaLabel}
        >
          <circle
            cx={70}
            cy={70}
            r={radius}
            fill="transparent"
            stroke="#ECEAF8"
            strokeWidth={22}
          />
          {segments.map((seg) => (
            <circle
              key={seg.label}
              cx={70}
              cy={70}
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth={hoveredIndex === seg.index ? 26 : 22}
              strokeDasharray={`${seg.dashLength} ${circumference}`}
              strokeDashoffset={seg.dashOffset}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() => setHoveredIndex(seg.index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </svg>

        {/* Center Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="text-[9px] font-bold uppercase tracking-[0.9px] text-nido-muted">
            {activeSlice ? activeSlice.label : centerLabel}
          </span>
          <strong className="mt-0.5 font-display text-[15px] font-extrabold tracking-[-0.5px] text-nido-ink">
            {activeSlice ? formatCompactInr(activeSlice.value) : centerValue}
          </strong>
          {activeSlice && (
            <span className="text-[10px] font-semibold text-[#5B21B6]">
              {activeSlice.pct.toFixed(1)}%
            </span>
          )}
        </div>
      </div>

      {/* Detailed Legend */}
      <div className="w-full min-w-0 flex-1 space-y-2.5">
        {segments.map((seg) => (
          <div
            key={seg.label}
            onMouseEnter={() => setHoveredIndex(seg.index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`rounded-xl border px-3 py-2.5 transition-colors ${
              hoveredIndex === seg.index
                ? 'border-[#C7BDF5] bg-[#FAF8FF]'
                : 'border-[#ECEAF8] bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="flex min-w-0 items-center gap-2 font-semibold text-nido-ink">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                  aria-hidden="true"
                />
                <span className="truncate">{seg.label}</span>
              </span>
              <span className="shrink-0 font-bold text-nido-ink">
                {formatInr(seg.value)}
                <span className="ml-1.5 text-[10px] font-semibold text-[#5B21B6]">
                  ({seg.pct.toFixed(1)}%)
                </span>
              </span>
            </div>
            <p className="mt-1 pl-[18px] text-[10px] leading-[1.5] text-nido-muted">
              {seg.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const DEPARTMENTS: SpendDepartment[] = ['IT', 'Operations', 'Administration'];

export const SpendIntelligenceSection: React.FC = () => {
  const [dashboardView, setDashboardView] = useState<DashboardView>('overview');
  const [clientFilter, setClientFilter] = useState<SpendClientFilter>('all');
  const [periodFilter, setPeriodFilter] = useState<SpendPeriodFilter>('quarter');
  const [breakdownMode, setBreakdownMode] = useState<SpendBreakdownMode>('category');

  const { months, clients, rows } = useMemo(
    () => filterSpendRows(clientFilter, periodFilter),
    [clientFilter, periodFilter]
  );

  const kpis = useMemo(
    () => computeSpendKpis(rows, clients, months.length),
    [rows, clients, months.length]
  );

  const filterContextLabel = useMemo(() => {
    const clientName =
      clients.length === 2
        ? 'All sample clients'
        : clients[0] === 'Alpha'
        ? 'Nido Alpha Solutions'
        : 'Nido Beta Enterprises';
    const periodText =
      months.length > 1
        ? `${SPEND_MONTHS[months[0]]}–${SPEND_MONTHS[months[months.length - 1]]} 2026`
        : `${SPEND_MONTHS[months[months.length - 1]]} 2026`;
    return `${clientName} · ${periodText} · Completed sample purchases only`;
  }, [clients, months]);

  const monthlySpend = useMemo(() => {
    const items = months.map((m) => {
      const monthRows = rows.filter((r) => r.month === m);
      return {
        monthIndex: m,
        label: SPEND_MONTHS[m],
        value: monthRows.reduce((s, r) => s + r.amount, 0),
        poCount: monthRows.length,
      };
    });
    const maxVal = Math.max(1, ...items.map((i) => i.value));
    const peak = items.reduce((best, cur) => (cur.value > best.value ? cur : best), items[0]);
    const avg = items.length > 0 ? kpis.totalSpend / items.length : 0;
    return { items, maxVal, peak, avg };
  }, [months, rows, kpis.totalSpend]);

  const breakdownSlices = useMemo<DonutSlice[]>(() => {
    const groups: Record<string, { value: number; count: number }> = {};
    for (const r of rows) {
      const key = SPEND_PRODUCTS[r.product][breakdownMode];
      if (!groups[key]) groups[key] = { value: 0, count: 0 };
      groups[key].value += r.amount;
      groups[key].count += 1;
    }
    return Object.entries(groups)
      .sort((a, b) => b[1].value - a[1].value)
      .map(([name, info], idx) => ({
        label: name,
        value: info.value,
        pct: kpis.totalSpend > 0 ? (info.value / kpis.totalSpend) * 100 : 0,
        detail: `${info.count} completed POs in selected period`,
        color: ROYAL_SLICE_COLORS[idx % ROYAL_SLICE_COLORS.length],
      }));
  }, [rows, breakdownMode, kpis.totalSpend]);

  const budgetSlices = useMemo<DonutSlice[]>(() => {
    return DEPARTMENTS.map((dept, idx) => {
      const spend = rows
        .filter((r) => SPEND_PRODUCTS[r.product].department === dept)
        .reduce((s, r) => s + r.amount, 0);
      const limit = clients.reduce((s, c) => s + BUDGET_PER_MONTH[c][dept] * months.length, 0);
      const usedPct = limit > 0 ? ((spend / limit) * 100).toFixed(1) : '0.0';
      const diffText =
        limit >= spend
          ? `${formatInr(limit - spend)} remaining`
          : `${formatInr(spend - limit)} over budget`;
      return {
        label: dept,
        value: spend,
        pct: kpis.totalSpend > 0 ? (spend / kpis.totalSpend) * 100 : 0,
        detail: `${formatInr(limit)} budget · ${usedPct}% used · ${diffText}`,
        color: ROYAL_SLICE_COLORS[idx % ROYAL_SLICE_COLORS.length],
      };
    });
  }, [rows, clients, months.length, kpis.totalSpend]);

  const vendorSlices = useMemo<DonutSlice[]>(() => {
    return SPEND_VENDORS.map((vendor, idx) => {
      const purchases = rows.filter((r) => r.vendor === vendor);
      const value = purchases.reduce((s, r) => s + r.amount, 0);
      return {
        label: vendor,
        value,
        pct: kpis.totalSpend > 0 ? (value / kpis.totalSpend) * 100 : 0,
        detail: `${purchases.length} completed POs · Fulfilment tracked`,
        color: ROYAL_SLICE_COLORS[idx % ROYAL_SLICE_COLORS.length],
      };
    }).sort((a, b) => b.value - a.value);
  }, [rows, kpis.totalSpend]);

  const executiveHighlights = useMemo(() => {
    const topCategory = breakdownSlices[0];
    const leadVendor = vendorSlices[0];
    const avgPoValue = kpis.orderCount > 0 ? kpis.totalSpend / kpis.orderCount : 0;
    return {
      topCategory: topCategory ? `${topCategory.label} (${topCategory.pct.toFixed(0)}%)` : '—',
      leadVendor: leadVendor ? `${leadVendor.label} (${leadVendor.pct.toFixed(0)}%)` : '—',
      avgPoValue: formatInr(avgPoValue),
      budgetUsed: `${kpis.usedPercent.toFixed(1)}%`,
    };
  }, [breakdownSlices, vendorSlices, kpis]);

  const opportunityRows = useMemo(() => {
    return SPEND_PRODUCTS.map((prod) => {
      const prodRows = rows.filter((r) => r.product === prod.index);
      const qty = prodRows.reduce((s, r) => s + r.qty, 0);
      const totalAmt = prodRows.reduce((s, r) => s + r.amount, 0);
      const avgPaid = qty > 0 ? totalAmt / qty : 0;
      const bestQuote = Math.min(...prod.quotes);
      const modelledDiff = computeQuoteOpportunity(prodRows);
      return {
        prod,
        qty,
        avgPaid,
        bestQuote,
        modelledDiff,
      };
    });
  }, [rows]);

  const handleExportCsv = () => {
    const csvContent = buildSpendCsv(rows);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Nido_Sample_Purchase_Analysis_${clientFilter}_${periodFilter}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section
      id="intelligence"
      className="bg-gradient-to-b from-[#F4F1FC] to-[#ECE9FA] py-[60px] min-[701px]:py-[80px] min-[1001px]:py-[104px]"
    >
      <div className="nido-container">
        <div className="mb-7 min-[701px]:mb-11 flex flex-col min-[701px]:flex-row min-[701px]:items-end justify-between gap-5 min-[701px]:gap-11">
          <div>
            <p className="nido-eyebrow text-[#6D28D9] mb-4">PURCHASE INTELLIGENCE</p>
            <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
              Know where it goes.
              <br />
              <span className="nido-serif-accent bg-gradient-to-r from-[#6D28D9] via-[#2B3FE8] to-[#0284C7] bg-clip-text text-transparent">
                Make every rupee count.
              </span>
            </h2>
          </div>
          <p className="max-w-full min-[701px]:max-w-[380px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-nido-muted">
            Bring client purchases into a consistent view. Understand spending, compare like-for-like
            vendor quotes and plan the next purchase with context.
          </p>
        </div>

        {/* Disclaimer banner */}
        <div className="mb-6 flex flex-col min-[1001px]:flex-row min-[1001px]:items-center justify-between gap-1.5 min-[1001px]:gap-5 rounded-[12px] border border-[#DDD7FA] bg-white/85 backdrop-blur-sm px-5 py-4 text-[12px] min-[701px]:text-[13px] leading-[1.7] text-nido-ink shadow-sm">
          <strong className="text-[#4C1D95]">Interactive dashboard · Illustrative data</strong>
          <span className="text-nido-muted">
            Sample purchases, budgets and quotes. No live client data or guaranteed savings.
          </span>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div
            className="flex w-full min-[701px]:w-fit gap-[5px] rounded-[10px] border border-[#DCD6F7] bg-white/85 p-[5px] shadow-sm"
            role="group"
            aria-label="Dashboard view"
          >
            <button
              type="button"
              aria-pressed={dashboardView === 'overview'}
              onClick={() => setDashboardView('overview')}
              className={`flex-1 min-[701px]:flex-none rounded-[7px] px-2 min-[701px]:px-[15px] py-3 min-[701px]:py-[11px] text-[12px] min-[701px]:text-[13px] font-semibold transition-all ${
                dashboardView === 'overview'
                  ? 'bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-sm'
                  : 'bg-transparent text-nido-muted hover:text-nido-ink'
              }`}
            >
              Purchase dashboard
            </button>
            <button
              type="button"
              aria-pressed={dashboardView === 'savings'}
              onClick={() => setDashboardView('savings')}
              className={`flex-1 min-[701px]:flex-none rounded-[7px] px-2 min-[701px]:px-[15px] py-3 min-[701px]:py-[11px] text-[12px] min-[701px]:text-[13px] font-semibold transition-all ${
                dashboardView === 'savings'
                  ? 'bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-sm'
                  : 'bg-transparent text-nido-muted hover:text-nido-ink'
              }`}
            >
              Cost opportunities
            </button>
          </div>

          <div className="flex w-full min-[1001px]:w-auto flex-wrap items-end gap-2.5 min-[701px]:gap-3">
            <label className="flex flex-1 min-[701px]:flex-none min-w-[130px] flex-col gap-[7px] text-[12px] font-semibold text-nido-ink">
              <span>Client</span>
              <select
                id="spend-client"
                value={clientFilter}
                onChange={(e) => setClientFilter(e.target.value as SpendClientFilter)}
                className="w-full rounded-[7px] border border-[#d3dced] bg-white px-3 py-[11px] text-[12px] min-[701px]:text-[14px] font-normal text-nido-ink outline-none focus:border-[#6D28D9]"
              >
                <option value="all">All sample clients</option>
                <option value="Alpha">Nido Alpha Solutions</option>
                <option value="Beta">Nido Beta Enterprises</option>
              </select>
            </label>

            <label className="flex flex-1 min-[701px]:flex-none min-w-[130px] flex-col gap-[7px] text-[12px] font-semibold text-nido-ink">
              <span>Period</span>
              <select
                id="spend-period"
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value as SpendPeriodFilter)}
                className="w-full rounded-[7px] border border-[#d3dced] bg-white px-3 py-[11px] text-[12px] min-[701px]:text-[14px] font-normal text-nido-ink outline-none focus:border-[#6D28D9]"
              >
                <option value="quarter">Oct–Dec 2026</option>
                <option value="month">December 2026</option>
                <option value="half">Jul–Dec 2026</option>
              </select>
            </label>

            <button
              type="button"
              id="export-spend"
              onClick={handleExportCsv}
              className="w-full min-[701px]:w-auto rounded-[7px] border border-[#d3dced] bg-white px-3.5 py-3 text-[12px] font-semibold text-[#5B21B6] transition-colors hover:border-[#6D28D9] hover:bg-nido-tint-indigo"
            >
              Export purchases CSV
            </button>
          </div>
        </div>

        <p className="my-[18px] text-[12px] text-nido-muted" aria-live="polite">
          {filterContextLabel}
        </p>

        {/* KPI Cards */}
        <div className="mb-4 grid grid-cols-2 min-[1001px]:grid-cols-4 gap-2.5 min-[701px]:gap-3.5">
          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#5B21B6]/60 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
            <span className="block min-h-[36px] min-[701px]:min-h-[32px] text-[11px] min-[701px]:text-[12px] text-[#61708b]">
              Recorded purchase spend
            </span>
            <strong className="my-2 block font-display text-[24px] min-[701px]:text-[clamp(23px,2.4vw,34px)] font-extrabold tracking-[-1px] text-nido-ink">
              {formatInr(kpis.totalSpend)}
            </strong>
            <small className="block text-[10px] min-[701px]:text-[11px] leading-[1.7] text-[#71809a]">
              Completed sample purchases · Excludes GST
            </small>
          </article>

          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#2B3FE8]/60 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
            <span className="block min-h-[36px] min-[701px]:min-h-[32px] text-[11px] min-[701px]:text-[12px] text-[#61708b]">
              {kpis.isOverBudget ? 'Over budget' : 'Budget remaining'}
            </span>
            <strong
              className={`my-2 block font-display text-[24px] min-[701px]:text-[clamp(23px,2.4vw,34px)] font-extrabold tracking-[-1px] ${
                kpis.isOverBudget ? 'text-[#b13c45]' : 'text-nido-ink'
              }`}
            >
              {formatInr(Math.abs(kpis.budgetRemaining))}
            </strong>
            <small className="block text-[10px] min-[701px]:text-[11px] leading-[1.7] text-[#71809a]">
              Of {formatInr(kpis.totalBudget)} sample budget · {kpis.usedPercent.toFixed(1)}% used
            </small>
          </article>

          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#0EA5E9]/60 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
            <span className="block min-h-[36px] min-[701px]:min-h-[32px] text-[11px] min-[701px]:text-[12px] text-[#61708b]">
              Purchase orders
            </span>
            <strong className="my-2 block font-display text-[24px] min-[701px]:text-[clamp(23px,2.4vw,34px)] font-extrabold tracking-[-1px] text-nido-ink">
              {kpis.orderCount}
            </strong>
            <small className="block text-[10px] min-[701px]:text-[11px] leading-[1.7] text-[#71809a]">
              {kpis.vendorCount} sample vendors · {clients.length} client
              {clients.length > 1 ? 's' : ''}
            </small>
          </article>

          <article className="rounded-xl border border-nido-ink bg-gradient-to-br from-[#0B102B] via-[#1B1D5C] to-[#3E1778] px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] text-nido-lime shadow-elevated">
            <span className="block min-h-[36px] min-[701px]:min-h-[32px] text-[11px] min-[701px]:text-[12px] text-[#c1cce2]">
              Quote comparison opportunity
            </span>
            <strong className="my-2 block font-display text-[24px] min-[701px]:text-[clamp(23px,2.4vw,34px)] font-extrabold tracking-[-1px] text-nido-lime">
              {formatInr(kpis.quoteOpportunity)}
            </strong>
            <small className="block text-[10px] min-[701px]:text-[11px] leading-[1.7] text-[#c1cce2]">
              Modelled on the same purchased quantities
            </small>
          </article>
        </div>

        {/* Executive Insights Strip */}
        <div className="mb-[22px] grid grid-cols-2 min-[1001px]:grid-cols-4 gap-2.5 min-[701px]:gap-3.5 rounded-xl border border-[#DDD7FA] bg-white/80 px-4 py-3 text-[11px] backdrop-blur-sm">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.8px] text-nido-muted">
              Top Spend Focus
            </span>
            <strong className="mt-0.5 block font-semibold text-nido-ink">
              {executiveHighlights.topCategory}
            </strong>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.8px] text-nido-muted">
              Lead Supply Partner
            </span>
            <strong className="mt-0.5 block font-semibold text-nido-ink">
              {executiveHighlights.leadVendor}
            </strong>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.8px] text-nido-muted">
              Average PO Value
            </span>
            <strong className="mt-0.5 block font-semibold text-[#5B21B6]">
              {executiveHighlights.avgPoValue}
            </strong>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.8px] text-nido-muted">
              Budget Utilization
            </span>
            <strong className="mt-0.5 block font-semibold text-nido-ink">
              {executiveHighlights.budgetUsed} of allocation
            </strong>
          </div>
        </div>

        {/* Purchase Dashboard View */}
        {dashboardView === 'overview' && (
          <div id="purchase-dashboard" className="space-y-5">
            <div className="grid grid-cols-1 min-[1001px]:grid-cols-[1.05fr_1fr] gap-[15px] min-[1001px]:gap-5">
              {/* Spend Over Time Bar Chart */}
              <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
                <div className="mb-5 flex items-start justify-between gap-3 min-[701px]:gap-5">
                  <div>
                    <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                      Spend over time
                    </h3>
                    <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                      Completed purchases in the selected period
                    </p>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-[#F5F3FC] px-2.5 py-1 text-[9px] min-[701px]:text-[10px] font-semibold text-[#5B21B6]">
                    INR · Excl. GST
                  </span>
                </div>

                <div
                  role="img"
                  aria-label={monthlySpend.items
                    .map((item) => `${item.label} ${formatInr(item.value)}`)
                    .join('; ')}
                  className="flex h-[210px] min-[701px]:h-[230px] items-stretch gap-2.5 min-[701px]:gap-4 px-2 pt-5"
                  style={{
                    background:
                      'repeating-linear-gradient(to top, transparent 0, transparent 49px, #edeaf9 50px)',
                  }}
                >
                  {monthlySpend.items.map((item, idx) => {
                    const barHeightPx = Math.max(2, (item.value / monthlySpend.maxVal) * 165);
                    const isLast = idx === monthlySpend.items.length - 1;
                    return (
                      <div
                        key={item.label}
                        className="group flex min-w-0 flex-1 flex-col items-center justify-end"
                      >
                        <b className="mb-2 whitespace-nowrap text-[9px] min-[701px]:text-[10px] font-semibold text-[#5B21B6]">
                          {formatCompactInr(item.value)}
                        </b>
                        <div
                          title={`${item.label}: ${formatInr(item.value)} (${item.poCount} POs)`}
                          className={`w-[min(100%,55px)] rounded-t-[6px] transition-opacity group-hover:opacity-90 ${
                            isLast
                              ? 'bg-gradient-to-t from-[#C4993B] to-nido-lime'
                              : 'bg-gradient-to-t from-nido-blue to-[#7C3AED]'
                          }`}
                          style={{ height: `${barHeightPx}px` }}
                        />
                        <small className="h-7 pt-2 text-[10px] min-[701px]:text-[11px] font-medium text-[#60708e]">
                          {item.label}
                        </small>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#F0EDF9] pt-3 text-[11px] text-[#72809a]">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-[7px] w-[7px] rounded-[2px] bg-[#5B21B6]" aria-hidden="true" />
                    Recorded spend
                  </span>
                  <span>
                    Peak: <strong className="text-nido-ink">{monthlySpend.peak?.label}</strong> (
                    {formatCompactInr(monthlySpend.peak?.value ?? 0)})
                  </span>
                  <span className="ml-auto font-semibold text-nido-ink">
                    Avg {formatCompactInr(monthlySpend.avg)}/mo · Total {formatInr(kpis.totalSpend)}
                  </span>
                </div>
              </article>

              {/* Where the Spend Sits — Pie / Donut Chart */}
              <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="mb-1 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                      Where the spend sits
                    </h3>
                    <p className="text-[11px] min-[701px]:text-[12px] leading-[1.6] text-nido-muted">
                      Compare categories or owning departments
                    </p>
                  </div>

                  <div
                    className="flex w-fit gap-[4px] rounded-[9px] bg-[#F2EEFF] p-[4px]"
                    role="group"
                    aria-label="Spend breakdown"
                  >
                    <button
                      type="button"
                      aria-pressed={breakdownMode === 'category'}
                      onClick={() => setBreakdownMode('category')}
                      className={`rounded-[6px] px-3 py-1.5 text-[11px] font-semibold transition-all ${
                        breakdownMode === 'category'
                          ? 'bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-sm'
                          : 'bg-transparent text-nido-muted hover:text-nido-ink'
                      }`}
                    >
                      Category
                    </button>
                    <button
                      type="button"
                      aria-pressed={breakdownMode === 'department'}
                      onClick={() => setBreakdownMode('department')}
                      className={`rounded-[6px] px-3 py-1.5 text-[11px] font-semibold transition-all ${
                        breakdownMode === 'department'
                          ? 'bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-sm'
                          : 'bg-transparent text-nido-muted hover:text-nido-ink'
                      }`}
                    >
                      Department
                    </button>
                  </div>
                </div>

                <RoyalDonutChart
                  ariaLabel={`Where the spend sits pie chart by ${breakdownMode}`}
                  centerLabel={breakdownMode === 'category' ? 'Total Spend' : 'By Dept'}
                  centerValue={formatCompactInr(kpis.totalSpend)}
                  slices={breakdownSlices}
                />
              </article>
            </div>

            <div className="grid grid-cols-1 min-[1001px]:grid-cols-2 gap-[15px] min-[1001px]:gap-5">
              {/* Budget Control — Pie / Donut Chart */}
              <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                      Budget control
                    </h3>
                    <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                      Spend distribution against illustrative department budgets
                    </p>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-[#F5F3FC] px-2.5 py-1 text-[10px] font-semibold text-[#5B21B6]">
                    {kpis.usedPercent.toFixed(1)}% Used
                  </span>
                </div>

                <RoyalDonutChart
                  ariaLabel="Budget control pie chart by department"
                  centerLabel="Budget Used"
                  centerValue={`${kpis.usedPercent.toFixed(1)}%`}
                  slices={budgetSlices}
                />

                <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                  Budget values are sample allocations for the selected months. Pending requests and
                  commitments are not included.
                </p>
              </article>

              {/* Vendor Concentration — Pie / Donut Chart */}
              <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                      Vendor concentration
                    </h3>
                    <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                      See how purchases are distributed across supply partners
                    </p>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-[#F5F3FC] px-2.5 py-1 text-[10px] font-semibold text-[#5B21B6]">
                    {kpis.vendorCount} Vendors
                  </span>
                </div>

                <RoyalDonutChart
                  ariaLabel="Vendor concentration pie chart"
                  centerLabel="Active POs"
                  centerValue={`${kpis.orderCount} POs`}
                  slices={vendorSlices}
                />

                <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                  Use concentration as a review signal alongside fulfilment, quality and continuity
                  requirements.
                </p>
              </article>
            </div>
          </div>
        )}

        {/* Cost Opportunities View */}
        {dashboardView === 'savings' && (
          <div id="savings-dashboard">
            <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
              <div className="mb-5 flex items-start justify-between gap-3 min-[701px]:gap-5">
                <div>
                  <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                    Same product. Different vendor quotes.
                  </h3>
                  <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                    Illustrative alternatives with the same configuration, term and service
                    assumptions.
                  </p>
                </div>
                <span className="max-w-[110px] min-[701px]:max-w-none rounded-[5px] bg-[#f0f6df] px-2.5 py-2 text-[8px] min-[701px]:text-[9px] font-semibold leading-[1.6] text-[#526d21]">
                  SCENARIO, NOT REALISED SAVINGS
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse whitespace-nowrap text-left text-[11px] min-[701px]:text-[12px]">
                  <thead>
                    <tr className="border-b border-nido-line bg-[#FAF9FF] text-[11px] font-semibold text-[#6d7c98]">
                      <th scope="col" className="px-3 py-3.5">
                        Comparable item
                      </th>
                      <th scope="col" className="px-3 py-3.5">
                        Purchased quantity
                      </th>
                      <th scope="col" className="px-3 py-3.5">
                        Avg. paid / unit
                      </th>
                      <th scope="col" className="px-3 py-3.5">
                        Best sample quote / unit
                      </th>
                      <th scope="col" className="px-3 py-3.5">
                        Modelled difference
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {opportunityRows.map(({ prod, qty, avgPaid, bestQuote, modelledDiff }) => (
                      <tr
                        key={prod.name}
                        className="border-b border-nido-line transition-colors hover:bg-[#FAF9FF] last:border-b-0"
                      >
                        <td className="px-3 py-4 font-medium text-nido-ink">
                          {prod.name}
                          <small className="mt-1 block text-[10px] font-normal text-[#8290a7]">
                            {prod.spec}
                          </small>
                        </td>
                        <td className="px-3 py-4 text-nido-ink">{qty}</td>
                        <td className="px-3 py-4 text-nido-ink">{formatInr(avgPaid)}</td>
                        <td className="px-3 py-4 text-nido-ink">{formatInr(bestQuote)}</td>
                        <td className="px-3 py-4 font-semibold text-[#5B21B6]">
                          {formatInr(modelledDiff)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                Opportunity = Σ max(paid unit price − lowest comparable sample quote, 0) ×
                purchased quantity. Quotes are illustrative and exclude GST; validate availability,
                delivery, warranty and contract conditions before switching. This estimates an
                alternative purchase scenario, not a refund or booked saving.
              </p>
            </article>

            <div className="mt-5">
              <article className="min-w-0 rounded-card border border-[#DFDBF5] bg-white p-[15px] py-5 min-[701px]:p-6 shadow-sm">
                <span className="nido-eyebrow text-[#6D28D9] mb-2 block">
                  TURN INSIGHT INTO A NEXT STEP
                </span>
                <h3 className="mb-2 font-display text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                  Optimize with context.
                </h3>
                <ul className="grid grid-cols-1 min-[701px]:grid-cols-2 gap-x-8 list-disc pl-[18px] text-[13px] leading-[1.9] text-nido-muted">
                  <li className="my-2">
                    <strong className="text-nido-ink">Standardize specifications.</strong> Compare
                    equivalent configurations, quantities and licence terms.
                  </li>
                  <li className="my-2">
                    <strong className="text-nido-ink">Combine planned demand.</strong> Review
                    upcoming requests across departments before seeking volume quotes.
                  </li>
                  <li className="my-2">
                    <strong className="text-nido-ink">Check reusable inventory.</strong> Confirm
                    available assets before raising a new purchase request.
                  </li>
                  <li className="my-2">
                    <strong className="text-nido-ink">Review renewal usage.</strong> Check assigned
                    licences and renewal dates before renewing subscriptions.
                  </li>
                </ul>
                <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                  Suggested operating practices; inventory reuse and licence savings are not
                  quantified in this demo.
                </p>
              </article>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
