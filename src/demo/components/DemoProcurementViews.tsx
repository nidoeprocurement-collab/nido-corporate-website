import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Printer, Trash2, XCircle } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import {
  DEMO_CATALOGUE,
  DEMO_CLIENTS,
  DEMO_OFFERS,
  DEMO_VENDORS,
} from '../data/sampleData';
import { computeCartTotals, formatINR } from '../calculations/demoMath';
import type { DemoPurchaseOrder, DemoTab } from '../types/demo';

export const DemoCartView: React.FC<{ onNavigate: (tab: DemoTab) => void }> = ({ onNavigate }) => {
  const {
    state,
    setSelectedClientId,
    updateCartQuantity,
    switchCartVendor,
    removeFromCart,
    placeDemoOrder,
  } = useDemo();
  const [placedOrderNum, setPlacedOrderNum] = useState<string | null>(null);

  const summary = computeCartTotals(state.cart, DEMO_CATALOGUE, DEMO_OFFERS, DEMO_VENDORS);

  const handleCheckout = () => {
    const order = placeDemoOrder(state.selectedClientId);
    if (order) {
      setPlacedOrderNum(order.orderNumber);
    }
  };

  return (
    <div className="space-y-5">
      {placedOrderNum && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-success-600/30 bg-success-50 p-4 text-sm text-success-600">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-5 w-5" />
            <span>
              Order <strong>{placedOrderNum}</strong> created with status{' '}
              <strong>Pending Approval</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('approvals')}
            className="rounded-lg bg-success-600 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Review in Approvals →
          </button>
        </div>
      )}

      {summary.lines.length === 0 ? (
        <div className="rounded-2xl border border-surface-border bg-white p-10 text-center shadow-card">
          <h3 className="font-display text-lg font-bold text-navy-900">Your demo cart is empty</h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Add items from the Multi-Vendor Shop to simulate an order request.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-4 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Browse Multi-Vendor Shop
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {summary.lines.map((line) => {
              const altOffers = DEMO_OFFERS.filter((o) => o.itemId === line.itemId);
              return (
                <div
                  key={`${line.itemId}-${line.vendorId}`}
                  className="rounded-2xl border border-surface-border bg-white p-4 shadow-card"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-brand-500">
                        {line.sku}
                      </span>
                      <h4 className="font-display text-base font-bold text-navy-900">
                        {line.itemName}
                      </h4>
                      <p className="text-xs text-ink-secondary">
                        Unit Price: {formatINR(line.unitPrice)} • Tax: {line.taxRate}% GST
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(line.itemId, line.vendorId)}
                      className="text-xs font-medium text-red-600 hover:underline inline-flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-surface-border pt-3">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-medium text-ink-secondary">Vendor:</label>
                      <select
                        value={line.vendorId}
                        onChange={(e) =>
                          switchCartVendor(line.itemId, line.vendorId, e.target.value)
                        }
                        className="rounded-lg border border-surface-border bg-white px-2.5 py-1 text-xs font-semibold text-navy-900"
                      >
                        {altOffers.map((off) => {
                          const v = DEMO_VENDORS.find((vd) => vd.id === off.vendorId)!;
                          return (
                            <option key={off.vendorId} value={off.vendorId}>
                              {v.name} ({formatINR(off.unitPrice)})
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-lg border border-surface-border">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateCartQuantity(line.itemId, line.vendorId, line.quantity - 1)
                          }
                          className="p-1.5 text-ink-secondary hover:text-navy-900"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-navy-900">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateCartQuantity(line.itemId, line.vendorId, line.quantity + 1)
                          }
                          className="p-1.5 text-ink-secondary hover:text-navy-900"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="min-w-[90px] text-right text-sm font-bold text-navy-900">
                        {formatINR(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
              <h3 className="font-display text-base font-bold text-navy-900">Order Summary</h3>
              <div className="mt-4">
                <label className="block text-xs font-semibold text-navy-900">
                  Client Organization
                </label>
                <select
                  value={state.selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-xs font-semibold text-navy-900"
                >
                  {DEMO_CLIENTS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5 space-y-2 border-t border-surface-border pt-4 text-sm">
                <div className="flex justify-between text-ink-secondary">
                  <span>Subtotal</span>
                  <span>{formatINR(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-ink-secondary">
                  <span>Estimated Tax (GST)</span>
                  <span>{formatINR(summary.taxAmount)}</span>
                </div>
                <div className="flex justify-between border-t border-surface-border pt-2 text-base font-bold text-navy-900">
                  <span>Total</span>
                  <span>{formatINR(summary.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-5 w-full rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Place Demo Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const DemoOrdersView: React.FC = () => {
  const { state } = useDemo();

  return (
    <div className="space-y-4">
      {state.orders.map((order) => (
        <div
          key={order.id}
          className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-bold text-brand-500">
                {order.orderNumber}
              </span>
              <h3 className="font-display text-base font-bold text-navy-900">
                {order.clientName}
              </h3>
              <p className="text-xs text-ink-secondary">Created: {order.createdAt}</p>
            </div>
            <div className="text-right">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                  order.status === 'Approved'
                    ? 'bg-success-50 text-success-600'
                    : order.status === 'Rejected'
                      ? 'bg-red-50 text-red-600'
                      : 'bg-brand-50 text-brand-500'
                }`}
              >
                {order.status}
              </span>
              <p className="mt-1 text-sm font-bold text-navy-900">{formatINR(order.total)}</p>
            </div>
          </div>

          <div className="mt-3 border-t border-surface-border pt-3 text-xs text-ink-secondary">
            {order.items.map((l) => (
              <div key={`${l.sku}-${l.vendorId}`} className="flex justify-between py-0.5">
                <span>
                  {l.sku} — {l.itemName} × {l.quantity} ({l.vendorName})
                </span>
                <span className="font-semibold text-navy-900">{formatINR(l.lineTotal)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export const DemoApprovalsView: React.FC<{ onNavigate: (tab: DemoTab) => void }> = ({
  onNavigate,
}) => {
  const { state, approveDemoOrder, rejectDemoOrder } = useDemo();
  const pending = state.orders.filter((o) => o.status === 'Pending Approval');
  const [lastPoMessage, setLastPoMessage] = useState<string | null>(null);

  const handleApprove = (orderId: string) => {
    const pos = approveDemoOrder(orderId);
    if (pos.length > 0) {
      setLastPoMessage(`Generated ${pos.map((p) => p.poNumber).join(', ')}`);
    }
  };

  return (
    <div className="space-y-4">
      {lastPoMessage && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-success-600/30 bg-success-50 p-4 text-sm text-success-600">
          <span className="font-semibold">{lastPoMessage}</span>
          <button
            type="button"
            onClick={() => onNavigate('purchase-orders')}
            className="rounded-lg bg-success-600 px-3 py-1.5 text-xs font-semibold text-white"
          >
            View Purchase Orders →
          </button>
        </div>
      )}

      {pending.length === 0 ? (
        <div className="rounded-2xl border border-surface-border bg-white p-10 text-center shadow-card">
          <h3 className="font-display text-lg font-bold text-navy-900">
            No pending approvals in queue
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Place a new demo order from the Cart to test the approval workflow.
          </p>
        </div>
      ) : (
        pending.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-brand-500">
                  {order.orderNumber}
                </span>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {order.clientName}
                </h3>
                <p className="text-xs text-ink-secondary">
                  {order.items.length} line item(s) • Total: {formatINR(order.total)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleApprove(order.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-success-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Approve Demo Request
                </button>
                <button
                  type="button"
                  onClick={() => rejectDemoOrder(order.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                >
                  <XCircle className="h-4 w-4" />
                  Reject Demo Request
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export const DemoPurchaseOrdersView: React.FC = () => {
  const { state, receivePurchaseOrder } = useDemo();
  const [previewPo, setPreviewPo] = useState<DemoPurchaseOrder | null>(null);

  return (
    <div className="space-y-4">
      {state.purchaseOrders.map((po) => (
        <div
          key={po.id}
          className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-bold text-brand-500">{po.poNumber}</span>
              <h3 className="font-display text-base font-bold text-navy-900">{po.vendorName}</h3>
              <p className="text-xs text-ink-secondary">
                Ref Order: {po.orderNumber} • Client: {po.clientName}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  po.status === 'Received'
                    ? 'bg-success-50 text-success-600'
                    : 'bg-brand-50 text-brand-500'
                }`}
              >
                {po.status}
              </span>
              {po.status === 'Issued' && (
                <button
                  type="button"
                  onClick={() => receivePurchaseOrder(po.id)}
                  className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  Mark Goods Received
                </button>
              )}
              <button
                type="button"
                onClick={() => setPreviewPo(po)}
                className="inline-flex items-center gap-1 rounded-lg border border-surface-border px-3 py-1.5 text-xs font-semibold text-navy-900 hover:border-brand-500"
              >
                <Printer className="h-3.5 w-3.5" />
                Printable PO
              </button>
            </div>
          </div>
          <p className="mt-2 text-sm font-bold text-navy-900">PO Total: {formatINR(po.total)}</p>
        </div>
      ))}

      {previewPo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4">
          <div className="max-w-2xl w-full rounded-2xl bg-white p-6 shadow-elevated">
            <div className="flex items-start justify-between border-b border-surface-border pb-4">
              <div>
                <p className="text-xs font-bold uppercase text-brand-500">
                  NIDO Fictional Purchase Order Preview
                </p>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  {previewPo.poNumber}
                </h3>
                <p className="text-xs text-ink-secondary">
                  Vendor: {previewPo.vendorName} • Date: {previewPo.createdAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPo(null)}
                className="rounded-lg border border-surface-border px-3 py-1 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <table className="mt-4 w-full text-left text-xs">
              <thead className="border-b border-surface-border text-ink-secondary">
                <tr>
                  <th className="py-2">SKU</th>
                  <th className="py-2">Item</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {previewPo.items.map((l) => (
                  <tr key={l.itemId}>
                    <td className="py-2 font-mono">{l.sku}</td>
                    <td className="py-2">{l.itemName}</td>
                    <td className="py-2 text-right">{l.quantity}</td>
                    <td className="py-2 text-right font-semibold">{formatINR(l.lineTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 flex items-center justify-between border-t border-surface-border pt-4">
              <span className="text-xs text-ink-secondary">
                Sample document only — no live financial obligation.
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

