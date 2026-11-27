import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

const FEATURE_CATEGORIES = [
  {
    title: '1. Master Catalogue Control',
    items: ['Standardized SKU registry', 'Category & unit management', 'Centralized GST/tax rates'],
  },
  {
    title: '2. Multi-Vendor Sourcing',
    items: ['Multiple vendor offers per SKU', 'Lead-time & MOQ visibility', 'Stock availability checks'],
  },
  {
    title: '3. Guided Shopping & Cart',
    items: ['Category & keyword search', 'In-cart quantity adjustments', 'One-click vendor switching'],
  },
  {
    title: '4. Client Organization Mapping',
    items: ['Multi-client order tagging', 'Client-specific delivery context', 'Consolidated order history'],
  },
  {
    title: '5. Order Request Lifecycle',
    items: ['Structured order numbering', 'Pending Approval status tracking', 'Itemized subtotal & tax view'],
  },
  {
    title: '6. Role-Based Approvals',
    items: ['Dedicated approval queue', 'Approve or reject with reason', 'Clear requester/approver separation'],
  },
  {
    title: '7. Automated Purchase Orders',
    items: ['PO creation upon approval', 'Vendor-aligned PO line items', 'Printable PO document view'],
  },
  {
    title: '8. Inventory & Stock States',
    items: ['Physical, reserved & available counts', 'Received & delivered tracking', 'Rejected & damaged logs'],
  },
  {
    title: '9. Vendor Bills & Payables',
    items: ['Bill tracking against POs', 'Payment status visibility', 'Outstanding payable balances'],
  },
  {
    title: '10. Client Invoices & Adjustments',
    items: ['Invoice generation tracking', 'Debit & credit note records', 'Payment & balance reconciliation'],
  },
  {
    title: '11. Spend & Operational Reporting',
    items: ['Spend by category charts', 'Vendor distribution insights', 'Interactive status & vendor filters'],
  },
  {
    title: '12. Governance & Audit Readiness',
    items: ['Traceable document references', 'Consistent financial math', 'Controlled access architecture'],
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Features"
        description="Explore 12 structured feature categories of the NIDO Procurement Management Platform."
      />

      <section className="border-b border-surface-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
              Platform Capabilities
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Comprehensive procurement features built for operational clarity
            </h1>
            <p className="mt-4 text-base text-ink-secondary sm:text-lg">
              Every capability is designed to reduce manual coordination and keep purchasing,
              inventory, and finance synchronized.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {FEATURE_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-surface-border bg-white p-6 shadow-card"
            >
              <h2 className="font-display text-base font-bold text-navy-900">{category.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <Link
            to="/demo"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Test These Features in the Interactive Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

