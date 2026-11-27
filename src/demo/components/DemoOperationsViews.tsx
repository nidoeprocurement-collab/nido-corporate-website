import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDemo } from '../context/DemoContext';
import {
  computeAvailableStock,
  computeFinanceSummary,
  formatINR,
} from '../calculations/demoMath';
import { DEMO_VENDORS } from '../data/sampleData';

export const DemoInventoryView: React.FC = () => {
  const { state, recordStockAdjustment } = useDemo();

  return (
    <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-surface-border bg-surface-bg uppercase text-ink-secondary">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3 text-right">Physical</th>
              <th className="px-4 py-3 text-right">Reserved</th>
              <th className="px-4 py-3 text-right">Available</th>
              <th className="px-4 py-3 text-right">Received</th>
              <th className="px-4 py-3 text-right">Delivered</th>
              <th className="px-4 py-3 text-right">Rejected</th>
              <th className="px-4 py-3 text-right">Damaged</th>
              <th className="px-4 py-3">Demo Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {state.inventory.map((rec) => {
              const available = computeAvailableStock(rec);
              return (
                <tr key={rec.itemId} className="hover:bg-surface-bg/50">
                  <td className="px-4 py-3 font-mono font-semibold text-brand-500">{rec.sku}</td>
                  <td className="px-4 py-3 font-semibold text-navy-900">{rec.name}</td>
                  <td className="px-4 py-3 text-right font-semibold">{rec.physical}</td>
                  <td className="px-4 py-3 text-right">{rec.reserved}</td>
                  <td className="px-4 py-3 text-right font-bold text-success-600">{available}</td>
                  <td className="px-4 py-3 text-right">{rec.received}</td>
                  <td className="px-4 py-3 text-right">{rec.delivered}</td>
                  <td className="px-4 py-3 text-right">{rec.rejected}</td>
                  <td className="px-4 py-3 text-right">{rec.damaged}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => recordStockAdjustment(rec.itemId, 'delivered', 1)}
                        className="rounded border border-surface-border px-2 py-1 text-[11px] font-semibold hover:border-brand-500"
                      >
                        +1 Delivered
                      </button>
                      <button
                        type="button"
                        onClick={() => recordStockAdjustment(rec.itemId, 'damaged', 1)}
                        className="rounded border border-surface-border px-2 py-1 text-[11px] font-semibold text-red-600 hover:border-red-400"
                      >
                        +1 Damaged
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const DemoFinanceView: React.FC = () => {
  const { state, recordFinancePayment } = useDemo();
  const summary = computeFinanceSummary(state.finance);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-card">
          <p className="text-xs text-ink-secondary">Vendor Bills Total</p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatINR(summary.vendorBillsTotal)}
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-card">
          <p className="text-xs text-ink-secondary">Client Invoices Total</p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatINR(summary.clientInvoicesTotal)}
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-card">
          <p className="text-xs text-ink-secondary">Debit / Credit Notes</p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatINR(summary.adjustmentsTotal)}
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-card">
          <p className="text-xs text-ink-secondary">Outstanding Balance</p>
          <p className="mt-1 text-xl font-bold text-brand-500">
            {formatINR(summary.totalOutstanding)}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-surface-border bg-surface-bg uppercase text-ink-secondary">
              <tr>
                <th className="px-4 py-3">Doc #</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Party</th>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-right">Paid</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {state.finance.map((rec) => {
                const balance = Math.max(0, rec.amount - rec.paidAmount);
                return (
                  <tr key={rec.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-brand-500">
                      {rec.docNumber}
                    </td>
                    <td className="px-4 py-3 font-medium text-navy-900">{rec.type}</td>
                    <td className="px-4 py-3">{rec.partyName}</td>
                    <td className="px-4 py-3 font-mono text-ink-secondary">{rec.reference}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatINR(rec.amount)}</td>
                    <td className="px-4 py-3 text-right">{formatINR(rec.paidAmount)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          rec.status === 'Settled'
                            ? 'bg-success-50 text-success-600'
                            : 'bg-brand-50 text-brand-500'
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {balance > 0 ? (
                        <button
                          type="button"
                          onClick={() => recordFinancePayment(rec.id, balance)}
                          className="rounded-lg bg-brand-500 px-2.5 py-1 font-semibold text-white hover:bg-brand-600"
                        >
                          Settle Balance
                        </button>
                      ) : (
                        <span className="text-ink-secondary">Settled</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const DemoReportsView: React.FC = () => {
  const { state } = useDemo();
  const [vendorFilter, setVendorFilter] = useState('All');

  const lines = state.orders
    .filter((o) => o.status !== 'Rejected')
    .flatMap((o) => o.items)
    .filter((l) => vendorFilter === 'All' || l.vendorName === vendorFilter);

  const bySku = new Map<string, { sku: string; spend: number; qty: number }>();
  for (const line of lines) {
    const existing = bySku.get(line.sku) ?? { sku: line.sku, spend: 0, qty: 0 };
    existing.spend += line.lineTotal;
    existing.qty += line.quantity;
    bySku.set(line.sku, existing);
  }
  const chartData = Array.from(bySku.values());

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card">
        <div>
          <h3 className="font-display text-base font-bold text-navy-900">
            Procurement Spend & SKU Report
          </h3>
          <p className="text-xs text-ink-secondary">
            Filter non-rejected demo orders by supply partner.
          </p>
        </div>
        <select
          value={vendorFilter}
          onChange={(e) => setVendorFilter(e.target.value)}
          className="rounded-xl border border-surface-border bg-white px-3 py-2 text-xs font-semibold text-navy-900"
        >
          <option value="All">All Vendors</option>
          {DEMO_VENDORS.map((v) => (
            <option key={v.id} value={v.name}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="sku" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => formatINR(v)} />
              <Bar dataKey="spend" fill="#101D36" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

