import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ClipboardCheck, FileText, Package, Receipt, ShoppingCart } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import {
  computeAvailableStock,
  computeCartTotals,
  computeFinanceSummary,
  formatINR,
} from '../calculations/demoMath';
import { DEMO_CATALOGUE, DEMO_OFFERS, DEMO_VENDORS } from '../data/sampleData';
import type { DemoTab } from '../types/demo';

const CHART_COLORS = ['#246BCE', '#101D36', '#16A36A', '#4587DF'];

export const DemoDashboardView: React.FC<{ onNavigate: (tab: DemoTab) => void }> = ({
  onNavigate,
}) => {
  const { state } = useDemo();
  const cartSummary = computeCartTotals(state.cart, DEMO_CATALOGUE, DEMO_OFFERS, DEMO_VENDORS);
  const financeSummary = computeFinanceSummary(state.finance);
  const pendingApprovals = state.orders.filter((o) => o.status === 'Pending Approval').length;
  const totalAvailableStock = state.inventory.reduce(
    (sum, r) => sum + computeAvailableStock(r),
    0
  );

  // Spend by category from non-rejected orders
  const categoryMap = new Map<string, number>();
  for (const order of state.orders.filter((o) => o.status !== 'Rejected')) {
    for (const line of order.items) {
      categoryMap.set(line.category, (categoryMap.get(line.category) ?? 0) + line.lineTotal);
    }
  }
  const categoryData = Array.from(categoryMap.entries()).map(([name, value]) => ({
    name,
    value,
  }));

  // Spend by vendor from POs
  const vendorMap = new Map<string, number>();
  for (const po of state.purchaseOrders) {
    vendorMap.set(po.vendorName, (vendorMap.get(po.vendorName) ?? 0) + po.total);
  }
  const vendorData = Array.from(vendorMap.entries()).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          className="rounded-2xl border border-surface-border bg-white p-4 text-left shadow-card transition hover:border-brand-500"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="text-xs font-medium">Cart Items</span>
            <ShoppingCart className="h-4 w-4 text-brand-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-900">{cartSummary.itemCount}</p>
          <p className="mt-1 text-xs text-ink-secondary">{formatINR(cartSummary.total)}</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('approvals')}
          className="rounded-2xl border border-surface-border bg-white p-4 text-left shadow-card transition hover:border-brand-500"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="text-xs font-medium">Pending Approvals</span>
            <ClipboardCheck className="h-4 w-4 text-brand-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-900">{pendingApprovals}</p>
          <p className="mt-1 text-xs text-ink-secondary">Orders awaiting review</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('purchase-orders')}
          className="rounded-2xl border border-surface-border bg-white p-4 text-left shadow-card transition hover:border-brand-500"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="text-xs font-medium">Purchase Orders</span>
            <FileText className="h-4 w-4 text-brand-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-900">{state.purchaseOrders.length}</p>
          <p className="mt-1 text-xs text-ink-secondary">Issued & received</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('inventory')}
          className="rounded-2xl border border-surface-border bg-white p-4 text-left shadow-card transition hover:border-brand-500"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="text-xs font-medium">Available Stock</span>
            <Package className="h-4 w-4 text-success-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-900">{totalAvailableStock}</p>
          <p className="mt-1 text-xs text-ink-secondary">Units across 6 SKUs</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('finance')}
          className="rounded-2xl border border-surface-border bg-white p-4 text-left shadow-card transition hover:border-brand-500"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="text-xs font-medium">Open Balance</span>
            <Receipt className="h-4 w-4 text-brand-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-900">
            {formatINR(financeSummary.totalOutstanding)}
          </p>
          <p className="mt-1 text-xs text-ink-secondary">Bills & invoices open</p>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-bold text-navy-900">
            Order Spend by Category (Demo Data)
          </h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => formatINR(v)} />
                <Bar dataKey="value" fill="#246BCE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-bold text-navy-900">
            Purchase Order Allocation by Vendor
          </h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vendorData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={82}
                  label={({ name }) => name}
                >
                  {vendorData.map((_, idx) => (
                    <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatINR(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-navy-900">
              Suggested Demo Walkthrough
            </h3>
            <p className="text-xs text-ink-secondary">
              Try the end-to-end procurement cycle using the buttons below.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-500 hover:bg-brand-100"
            >
              1. Compare Vendors in Shop
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-500 hover:bg-brand-100"
            >
              2. Place Order in Cart
            </button>
            <button
              type="button"
              onClick={() => onNavigate('approvals')}
              className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-500 hover:bg-brand-100"
            >
              3. Approve into PO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

