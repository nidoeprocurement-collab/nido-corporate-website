export type SpendClientKey = 'Alpha' | 'Beta';
export type SpendClientFilter = 'all' | SpendClientKey;
export type SpendPeriodFilter = 'quarter' | 'month' | 'half';
export type SpendBreakdownMode = 'category' | 'department';
export type SpendDepartment = 'IT' | 'Operations' | 'Administration';
export type SpendCategory = 'Hardware' | 'Software' | 'Workplace' | 'Supplies';

export interface SpendProduct {
  index: number;
  name: string;
  spec: string;
  category: SpendCategory;
  department: SpendDepartment;
  prices: readonly [number, number, number];
  quotes: readonly [number, number, number];
}

export interface SpendPurchaseRow {
  id: string;
  date: string;
  month: number; // 0 = Jul .. 5 = Dec
  client: SpendClientKey;
  product: number;
  vendor: string;
  qty: number;
  price: number;
  amount: number;
}

export const SPEND_PRODUCTS: readonly SpendProduct[] = [
  {
    index: 0,
    name: 'Business laptop',
    spec: '16 GB RAM · 512 GB SSD · 3-year warranty',
    category: 'Hardware',
    department: 'IT',
    prices: [62000, 65000, 63500],
    quotes: [61000, 62500, 61800],
  },
  {
    index: 1,
    name: 'Productivity licence',
    spec: 'Business licence · 1 user · 12 months',
    category: 'Software',
    department: 'IT',
    prices: [7200, 7600, 7400],
    quotes: [7000, 7100, 7050],
  },
  {
    index: 2,
    name: 'Ergonomic chair',
    spec: 'Adjustable mesh · 3-year warranty',
    category: 'Workplace',
    department: 'Operations',
    prices: [8500, 9100, 8800],
    quotes: [8200, 8400, 8300],
  },
  {
    index: 3,
    name: 'Office supplies kit',
    spec: 'Standard monthly kit · identical contents',
    category: 'Supplies',
    department: 'Administration',
    prices: [1800, 1950, 1850],
    quotes: [1750, 1800, 1780],
  },
];

export const SPEND_VENDORS = [
  'Alpha Supply Co.',
  'Beta Business Supply',
  'Cedar Workplace',
] as const;

export const SPEND_MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export const BUDGET_PER_MONTH: Record<SpendClientKey, Record<SpendDepartment, number>> = {
  Alpha: { IT: 310000, Operations: 50000, Administration: 32000 },
  Beta: { IT: 290000, Operations: 55000, Administration: 35000 },
};

// Deterministic illustrative dataset: 48 completed sample POs (6 months x 2 clients x 4 products).
export const SPEND_PURCHASE_ROWS: readonly SpendPurchaseRow[] = (() => {
  const rows: SpendPurchaseRow[] = [];
  for (let m = 0; m < 6; m++) {
    for (let c = 0; c < 2; c++) {
      for (let p = 0; p < 4; p++) {
        const product = SPEND_PRODUCTS[p];
        const v = (m + c + p) % 3;
        const qty =
          p === 0
            ? 2 + ((m + c) % 3)
            : p === 1
            ? 8 + ((m * 2 + c) % 7)
            : p === 2
            ? 3 + ((m + c) % 4)
            : 12 + ((m + c) % 6);
        const price = product.prices[v];
        rows.push({
          id: `PO-DEMO-${String(rows.length + 1).padStart(3, '0')}`,
          date: `2026-${String(m + 7).padStart(2, '0')}-${String(5 + p * 4 + c).padStart(2, '0')}`,
          month: m,
          client: c ? 'Beta' : 'Alpha',
          product: p,
          vendor: SPEND_VENDORS[v],
          qty,
          price,
          amount: qty * price,
        });
      }
    }
  }
  return rows;
})();

export function formatInr(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export function formatCompactInr(value: number): string {
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}k`;
  return formatInr(value);
}

export function getMonthsForPeriod(period: SpendPeriodFilter): number[] {
  if (period === 'half') return [0, 1, 2, 3, 4, 5];
  if (period === 'month') return [5];
  return [3, 4, 5];
}

export function getClientsForFilter(client: SpendClientFilter): SpendClientKey[] {
  return client === 'all' ? ['Alpha', 'Beta'] : [client];
}

export function filterSpendRows(
  client: SpendClientFilter,
  period: SpendPeriodFilter
): { months: number[]; clients: SpendClientKey[]; rows: SpendPurchaseRow[] } {
  const months = getMonthsForPeriod(period);
  const clients = getClientsForFilter(client);
  const rows = SPEND_PURCHASE_ROWS.filter(
    (r) => months.includes(r.month) && clients.includes(r.client)
  );
  return { months, clients, rows };
}

export function computeQuoteOpportunity(rows: readonly SpendPurchaseRow[]): number {
  return rows.reduce((sum, r) => {
    const bestQuote = Math.min(...SPEND_PRODUCTS[r.product].quotes);
    return sum + Math.max(r.price - bestQuote, 0) * r.qty;
  }, 0);
}

export function computeTotalBudget(
  clients: readonly SpendClientKey[],
  monthCount: number
): number {
  return clients.reduce((sum, c) => {
    const monthly = Object.values(BUDGET_PER_MONTH[c]).reduce((a, b) => a + b, 0);
    return sum + monthly * monthCount;
  }, 0);
}

export function computeSpendKpis(
  rows: readonly SpendPurchaseRow[],
  clients: readonly SpendClientKey[],
  monthCount: number
) {
  const totalSpend = rows.reduce((s, r) => s + r.amount, 0);
  const totalBudget = computeTotalBudget(clients, monthCount);
  const budgetRemaining = totalBudget - totalSpend;
  const orderCount = rows.length;
  const vendorCount = new Set(rows.map((r) => r.vendor)).size;
  const quoteOpportunity = computeQuoteOpportunity(rows);

  return {
    totalSpend,
    totalBudget,
    budgetRemaining,
    isOverBudget: totalSpend > totalBudget,
    usedPercent: totalBudget > 0 ? (totalSpend / totalBudget) * 100 : 0,
    orderCount,
    vendorCount,
    quoteOpportunity,
  };
}

export function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return `"${str}"`;
}

export function buildSpendCsv(rows: readonly SpendPurchaseRow[]): string {
  const header = [
    'Sample data only',
    'PO',
    'Date',
    'Client',
    'Department',
    'Category',
    'Product',
    'Comparable specification',
    'Vendor',
    'Quantity',
    'Unit price INR excl GST',
    'Spend INR excl GST',
    'Lowest sample quote INR',
    'Modelled quote difference INR',
  ];

  const dataRows = rows.map((r) => {
    const prod = SPEND_PRODUCTS[r.product];
    const bestQuote = Math.min(...prod.quotes);
    const modelledDiff = Math.max(r.price - bestQuote, 0) * r.qty;
    return [
      'ILLUSTRATIVE',
      r.id,
      r.date,
      `Nido ${r.client}`,
      prod.department,
      prod.category,
      prod.name,
      prod.spec,
      r.vendor,
      r.qty,
      r.price,
      r.amount,
      bestQuote,
      modelledDiff,
    ];
  });

  const csvBody = [header, ...dataRows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');

  return `\ufeff${csvBody}`;
}
