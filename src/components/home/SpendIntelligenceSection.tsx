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

interface MetricBarProps {
  label: string;
  value: number;
  max: number;
  note?: string;
  alternateColor?: boolean;
}

const MetricBar: React.FC<MetricBarProps> = ({ label, value, max, note, alternateColor }) => {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div className="my-[15px] first:mt-0 last:mb-0">
      <div className="mb-2 flex items-center justify-between gap-4 text-[12px]">
        <span className="text-nido-ink">{label}</span>
        <strong className="whitespace-nowrap font-bold text-nido-ink">{formatInr(value)}</strong>
      </div>
      <div className="h-2 overflow-hidden rounded-[5px] bg-[#eceaf8]">
        <div
          className={`h-full rounded-[5px] ${
            alternateColor
              ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]'
              : 'bg-gradient-to-r from-[#5B21B6] to-nido-blue'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {note && <small className="mt-1.5 block text-[10px] leading-[1.6] text-[#74819a]">{note}</small>}
    </div>
  );
};

const DEPARTMENTS: SpendDepartment[] = ['IT', 'Operations', 'Administration'];

export const SpendIntelligenceSection: React.FC = () => {
  const [dashboardView, setDashboardView] = useState<DashboardView>('overview');
  const [clientFilter, setClientFilter] = useState<SpendClientFilter>('all');
  const [periodFilter, setPeriodFilter] = useState<SpendPeriodFilter>('quarter');
  const [breakdownMode, setBreakdownMode] = useState<SpendBreakdownMode>('category');
  const [discountRate, setDiscountRate] = useState<number>(5);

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
    const items = months.map((m) => ({
      monthIndex: m,
      label: SPEND_MONTHS[m],
      value: rows.filter((r) => r.month === m).reduce((s, r) => s + r.amount, 0),
    }));
    const maxVal = Math.max(1, ...items.map((i) => i.value));
    return { items, maxVal };
  }, [months, rows]);

  const breakdownRows = useMemo(() => {
    const groups: Record<string, number> = {};
    for (const r of rows) {
      const key = SPEND_PRODUCTS[r.product][breakdownMode];
      groups[key] = (groups[key] ?? 0) + r.amount;
    }
    return Object.entries(groups).sort((a, b) => b[1] - a[1]);
  }, [rows, breakdownMode]);

  const budgetRows = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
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
        dept,
        spend,
        limit,
        note: `${formatInr(limit)} budget · ${usedPct}% used · ${diffText}`,
      };
    });
  }, [rows, clients, months.length]);

  const vendorRows = useMemo(() => {
    return SPEND_VENDORS.map((vendor) => {
      const purchases = rows.filter((r) => r.vendor === vendor);
      const value = purchases.reduce((s, r) => s + r.amount, 0);
      const sharePct = kpis.totalSpend > 0 ? ((value / kpis.totalSpend) * 100).toFixed(1) : '0.0';
      return {
        vendor,
        value,
        note: `${sharePct}% of spend · ${purchases.length} completed POs`,
      };
    });
  }, [rows, kpis.totalSpend]);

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

  const scenarioSaving = useMemo(
    () => (kpis.totalSpend * discountRate) / 100,
    [kpis.totalSpend, discountRate]
  );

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
      className="bg-gradient-to-b from-[#F4F1FC] to-[#ECE9FA] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px]"
    >
      <div className="nido-container">
        <div className="mb-7 min-[701px]:mb-11 flex flex-col min-[701px]:flex-row min-[701px]:items-end justify-between gap-5 min-[701px]:gap-11">
          <div>
            <p className="nido-eyebrow text-[#6D28D9] mb-4">PURCHASE INTELLIGENCE</p>
            <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
              Know where it goes.
              <br />
              <span className="nido-serif-accent">Make every rupee count.</span>
            </h2>
          </div>
          <p className="max-w-full min-[701px]:max-w-[340px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-nido-muted">
            Bring client purchases into a consistent view. Understand spending, compare like-for-like
            vendor quotes and plan the next purchase with context.
          </p>
        </div>

        {/* Disclaimer banner */}
        <div className="mb-6 flex flex-col min-[1001px]:flex-row min-[1001px]:items-center justify-between gap-1.5 min-[1001px]:gap-5 rounded-[12px] border border-[#DDD7FA] bg-white/80 backdrop-blur-sm px-5 py-4 text-[12px] min-[701px]:text-[13px] leading-[1.7] text-nido-ink shadow-sm">
          <strong className="text-[#4C1D95]">Interactive dashboard · Illustrative data</strong>
          <span className="text-nido-muted">
            Sample purchases, budgets and quotes. No live client data or guaranteed savings.
          </span>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div
            className="flex w-full min-[701px]:w-fit gap-[5px] rounded-[10px] border border-[#DCD6F7] bg-white/80 p-[5px]"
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
                className="w-full rounded-[7px] border border-[#d3dced] bg-white px-3 py-[11px] text-[12px] min-[701px]:text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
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
                className="w-full rounded-[7px] border border-[#d3dced] bg-white px-3 py-[11px] text-[12px] min-[701px]:text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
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
              className="w-full min-[701px]:w-auto rounded-[7px] border border-[#d3dced] bg-white px-3.5 py-3 text-[12px] font-semibold text-nido-blue transition-colors hover:border-nido-blue hover:bg-nido-tint-blue"
            >
              Export purchases CSV
            </button>
          </div>
        </div>

        <p className="my-[18px] text-[12px] text-nido-muted" aria-live="polite">
          {filterContextLabel}
        </p>

        {/* KPI Cards */}
        <div className="mb-[22px] grid grid-cols-2 min-[1001px]:grid-cols-4 gap-2.5 min-[701px]:gap-3.5">
          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#5B21B6]/50 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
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

          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#2B3FE8]/50 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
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

          <article className="rounded-xl border border-[#DFDBF5] border-t-2 border-t-[#0EA5E9]/50 bg-white px-[13px] py-[18px] min-[701px]:px-5 min-[701px]:py-[23px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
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

        {/* Purchase Dashboard View */}
        {dashboardView === 'overview' && (
          <div id="purchase-dashboard" className="space-y-5">
            <div className="grid grid-cols-1 min-[701px]:grid-cols-[1.15fr_1fr] gap-[15px] min-[1001px]:gap-5">
              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <div className="mb-5 flex items-start justify-between gap-3 min-[701px]:gap-5">
                  <div>
                    <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                      Spend over time
                    </h3>
                    <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                      Completed purchases in the selected period
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-[9px] min-[701px]:text-[10px] text-[#71809a]">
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
                      'repeating-linear-gradient(to top, transparent 0, transparent 49px, #edf1f8 50px)',
                  }}
                >
                  {monthlySpend.items.map((item, idx) => {
                    const barHeightPx = Math.max(2, (item.value / monthlySpend.maxVal) * 165);
                    const isLast = idx === monthlySpend.items.length - 1;
                    return (
                      <div
                        key={item.label}
                        className="flex min-w-0 flex-1 flex-col items-center justify-end"
                      >
                        <b className="mb-2 whitespace-nowrap text-[9px] min-[701px]:text-[10px] font-medium text-[#62718d]">
                          {formatCompactInr(item.value)}
                        </b>
                        <div
                          title={`${item.label}: ${formatInr(item.value)}`}
                          className={`w-[min(100%,55px)] rounded-t-[6px] ${
                            isLast
                              ? 'bg-gradient-to-t from-[#C4993B] to-nido-lime'
                              : 'bg-gradient-to-t from-nido-blue to-[#7C3AED]'
                          }`}
                          style={{ height: `${barHeightPx}px` }}
                        />
                        <small className="h-7 pt-2 text-[10px] min-[701px]:text-[11px] text-[#60708e]">
                          {item.label}
                        </small>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] text-[#72809a]">
                  <i className="h-[7px] w-[7px] rounded-[2px] bg-nido-blue" aria-hidden="true" />
                  <span>Recorded spend</span>
                  <span className="ml-auto font-medium text-nido-ink">
                    Total {formatInr(kpis.totalSpend)}
                  </span>
                </div>
              </article>

              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <div className="mb-5">
                  <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                    Where the spend sits
                  </h3>
                  <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                    Compare categories or owning departments
                  </p>
                </div>

                <div
                  className="mb-[18px] flex w-fit gap-[5px] rounded-[9px] bg-[#F2EEFF] p-[5px]"
                  role="group"
                  aria-label="Spend breakdown"
                >
                  <button
                    type="button"
                    aria-pressed={breakdownMode === 'category'}
                    onClick={() => setBreakdownMode('category')}
                    className={`rounded-[6px] px-[13px] py-2 text-[12px] font-semibold transition-all ${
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
                    className={`rounded-[6px] px-[13px] py-2 text-[12px] font-semibold transition-all ${
                      breakdownMode === 'department'
                        ? 'bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-sm'
                        : 'bg-transparent text-nido-muted hover:text-nido-ink'
                    }`}
                  >
                    Department
                  </button>
                </div>

                <div>
                  {breakdownRows.map(([name, value], idx) => {
                    const pct =
                      kpis.totalSpend > 0 ? ((value / kpis.totalSpend) * 100).toFixed(1) : '0.0';
                    return (
                      <MetricBar
                        key={name}
                        label={name}
                        value={value}
                        max={kpis.totalSpend}
                        note={`${pct}% of selected spend`}
                        alternateColor={idx % 2 === 1}
                      />
                    );
                  })}
                </div>
              </article>
            </div>

            <div className="grid grid-cols-1 min-[701px]:grid-cols-[1.15fr_1fr] gap-[15px] min-[1001px]:gap-5">
              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <div className="mb-5">
                  <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                    Budget control
                  </h3>
                  <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                    Spend against illustrative department budgets
                  </p>
                </div>
                <div>
                  {budgetRows.map((row, idx) => (
                    <MetricBar
                      key={row.dept}
                      label={row.dept}
                      value={row.spend}
                      max={row.limit}
                      note={row.note}
                      alternateColor={idx % 2 === 1}
                    />
                  ))}
                </div>
                <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                  Budget values are sample allocations for the selected months. Pending requests and
                  commitments are not included.
                </p>
              </article>

              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <div className="mb-5">
                  <h3 className="mb-1.5 font-display text-[16px] min-[701px]:text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                    Vendor concentration
                  </h3>
                  <p className="text-[11px] min-[701px]:text-[12px] leading-[1.8] text-nido-muted">
                    See how purchases are distributed
                  </p>
                </div>
                <div>
                  {vendorRows.map((row, idx) => (
                    <MetricBar
                      key={row.vendor}
                      label={row.vendor}
                      value={row.value}
                      max={kpis.totalSpend}
                      note={row.note}
                      alternateColor={idx % 2 === 1}
                    />
                  ))}
                </div>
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
            <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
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
                    <tr className="border-b border-nido-line bg-[#f6f8fc] text-[11px] font-semibold text-[#6d7c98]">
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
                      <tr key={prod.name} className="border-b border-nido-line last:border-b-0">
                        <td className="px-3 py-4 font-medium text-nido-ink">
                          {prod.name}
                          <small className="mt-1 block text-[10px] font-normal text-[#8290a7]">
                            {prod.spec}
                          </small>
                        </td>
                        <td className="px-3 py-4 text-nido-ink">{qty}</td>
                        <td className="px-3 py-4 text-nido-ink">{formatInr(avgPaid)}</td>
                        <td className="px-3 py-4 text-nido-ink">{formatInr(bestQuote)}</td>
                        <td className="px-3 py-4 font-semibold text-nido-blue">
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

            <div className="mt-5 grid grid-cols-1 min-[701px]:grid-cols-2 gap-[15px] min-[1001px]:gap-5">
              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <span className="nido-eyebrow text-nido-blue mb-2 block">
                  TEST A PROCUREMENT SCENARIO
                </span>
                <h3 className="mb-2 font-display text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                  What could consolidation change?
                </h3>
                <p className="text-[13px] leading-[1.8] text-nido-muted">
                  Apply a hypothetical discount to the selected spend. This scenario is separate from
                  the vendor quote opportunity above and must not be added to it.
                </p>

                <label
                  htmlFor="discount-rate"
                  className="mt-6 mb-3.5 flex items-center justify-between text-[13px] font-medium text-nido-ink"
                >
                  <span>Assumed negotiated discount</span>
                  <strong className="font-bold text-nido-blue">{discountRate}%</strong>
                </label>

                <input
                  id="discount-rate"
                  type="range"
                  min={0}
                  max={15}
                  step={1}
                  value={discountRate}
                  onChange={(e) => setDiscountRate(Number(e.target.value))}
                  className="w-full cursor-pointer accent-nido-blue"
                />

                <div className="mt-[22px] flex items-center justify-between gap-3 rounded-[10px] bg-[#edf2ff] p-5">
                  <span className="text-[12px] text-nido-ink">Illustrative reduction</span>
                  <strong className="font-display text-[24px] min-[701px]:text-[28px] font-extrabold tracking-[-1px] text-nido-blue">
                    {formatInr(scenarioSaving)}
                  </strong>
                </div>

                <p className="mt-5 text-[11px] leading-[1.9] text-[#73809a]">
                  Spend × assumed discount. Real results depend on eligible volume, supplier
                  agreement and total cost.
                </p>
              </article>

              <article className="min-w-0 rounded-card border border-nido-line bg-white p-[15px] py-5 min-[701px]:p-5 min-[1001px]:p-[25px]">
                <span className="nido-eyebrow text-nido-blue mb-2 block">
                  TURN INSIGHT INTO A NEXT STEP
                </span>
                <h3 className="mb-2 font-display text-[18px] font-bold tracking-[-0.4px] text-nido-ink">
                  Optimize with context.
                </h3>
                <ul className="list-disc pl-[18px] text-[13px] leading-[1.9] text-nido-muted">
                  <li className="my-3.5">
                    <strong className="text-nido-ink">Standardize specifications.</strong> Compare
                    equivalent configurations, quantities and licence terms.
                  </li>
                  <li className="my-3.5">
                    <strong className="text-nido-ink">Combine planned demand.</strong> Review
                    upcoming requests across departments before seeking volume quotes.
                  </li>
                  <li className="my-3.5">
                    <strong className="text-nido-ink">Check reusable inventory.</strong> Confirm
                    available assets before raising a new purchase request.
                  </li>
                  <li className="my-3.5">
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
