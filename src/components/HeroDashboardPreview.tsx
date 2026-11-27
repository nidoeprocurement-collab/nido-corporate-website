import React from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  PackageCheck,
  TrendingUp,
} from 'lucide-react';

export const HeroDashboardPreview: React.FC = () => {
  return (
    <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-elevated sm:p-5">
      <div className="flex items-center justify-between border-b border-surface-border pb-3">
        <div className="flex items-center gap-2">
          <img
            src="/assets/nido-logo.png"
            alt="NIDO Technologies Logo"
            className="h-5 w-auto object-contain"
          />
          <span className="text-xs font-semibold text-navy-900">
            NIDO Procurement Control Center
          </span>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-500">
          Platform Preview
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-surface-border bg-surface-bg p-3">
          <p className="text-[11px] font-medium text-ink-secondary">Active Catalogue</p>
          <p className="mt-1 text-lg font-bold text-navy-900">6 Categories</p>
          <p className="mt-0.5 text-[11px] font-medium text-success-600">Standardized SKUs</p>
        </div>
        <div className="rounded-xl border border-surface-border bg-surface-bg p-3">
          <p className="text-[11px] font-medium text-ink-secondary">Approval Queue</p>
          <p className="mt-1 text-lg font-bold text-navy-900">Role-Gated</p>
          <p className="mt-0.5 text-[11px] font-medium text-brand-500">Audit Logged</p>
        </div>
        <div className="rounded-xl border border-surface-border bg-surface-bg p-3">
          <p className="text-[11px] font-medium text-ink-secondary">PO & Finance</p>
          <p className="mt-1 text-lg font-bold text-navy-900">3-Way Sync</p>
          <p className="mt-0.5 text-[11px] font-medium text-ink-secondary">Order → PO → Bill</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-surface-border bg-white p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-navy-900">
            Multi-Vendor Comparison Snapshot
          </span>
          <span className="text-[11px] font-medium text-ink-secondary">Sample SKU: LAP-001</span>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { vendor: 'Apex Office Systems', price: '₹52,400', lead: '3 days', badge: 'Lowest Price' },
            { vendor: 'Metro Tech Supplies', price: '₹53,900', lead: '2 days', badge: 'Fastest Lead' },
            { vendor: 'Crestline Commercial', price: '₹55,200', lead: '5 days', badge: 'Net-30 Terms' },
          ].map((row) => (
            <div
              key={row.vendor}
              className="flex items-center justify-between rounded-lg bg-surface-bg px-3 py-2 text-xs"
            >
              <div>
                <p className="font-semibold text-navy-900">{row.vendor}</p>
                <p className="text-[11px] text-ink-secondary">Lead time: {row.lead}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-navy-900">{row.price}</p>
                <span className="inline-block rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-500">
                  {row.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        {[
          { icon: FileSpreadsheet, label: 'Catalogue' },
          { icon: ClipboardCheck, label: 'Approvals' },
          { icon: PackageCheck, label: 'Inventory' },
          { icon: TrendingUp, label: 'Reports' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center rounded-lg border border-surface-border bg-surface-bg px-2 py-2.5"
          >
            <item.icon className="h-4 w-4 text-brand-500" />
            <span className="mt-1 text-[11px] font-medium text-ink-primary">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg bg-success-50 px-3 py-2 text-xs font-medium text-success-600">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>Try this entire workflow live in the Interactive Demo — no login required.</span>
      </div>
    </div>
  );
};

