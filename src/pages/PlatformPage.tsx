import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Building2,
  ClipboardCheck,
  FileText,
  Layers,
  Package,
  Play,
  Receipt,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

const MODULES = [
  {
    code: 'Module A',
    icon: Layers,
    title: 'Master Catalogue Management',
    benefit: 'Standardize product definitions, SKUs, categories, units, and tax classifications.',
    preview: ['LAP-001 • Enterprise Laptop 14"', 'NET-001 • Managed Gigabit Switch', '18% GST Standardized'],
  },
  {
    code: 'Module B',
    icon: Users,
    title: 'Vendor & Supplier Directory',
    benefit: 'Maintain approved vendor profiles, lead times, payment terms, and fulfilment ratings.',
    preview: ['4 Active Supply Partners', 'Net-15 / Net-30 Terms', 'Mapped SKU Offerings'],
  },
  {
    code: 'Module C',
    icon: ShoppingBag,
    title: 'Multi-Vendor Shop & Comparison',
    benefit: 'Compare vendor prices, MOQs, stock, and lead times side by side before adding to cart.',
    preview: ['Side-by-side Unit Price', 'MOQ & Stock Verification', 'In-Cart Vendor Switching'],
  },
  {
    code: 'Module D',
    icon: Building2,
    title: 'Client & Order Management',
    benefit: 'Track order requests by client organization with line-level quantities and tax totals.',
    preview: ['Client-Tagged Orders', 'Draft → Pending → Approved', 'Full Line Breakdown'],
  },
  {
    code: 'Module E',
    icon: ClipboardCheck,
    title: 'Approval Workflows',
    benefit: 'Route submitted orders to authorized reviewers for approval or rejection with audit notes.',
    preview: ['Role-Gated Decision Queue', 'Instant PO Conversion', 'Rejection Reason Capture'],
  },
  {
    code: 'Module F',
    icon: FileText,
    title: 'Purchase Order Generation',
    benefit: 'Automatically generate numbered POs from approved orders with printable document views.',
    preview: ['Auto-Numbered DEMO-POs', 'Vendor & Delivery Terms', 'Print-Ready PO Layout'],
  },
  {
    code: 'Module G',
    icon: Package,
    title: 'Inventory & Stock Tracking',
    benefit: 'Monitor physical, reserved, available, received, delivered, rejected, and damaged stock.',
    preview: ['Physical vs. Available', 'GRN Receipt Updates', 'Damage & Rejection Logs'],
  },
  {
    code: 'Module H',
    icon: Receipt,
    title: 'Bills, Invoices & Finance',
    benefit: 'Reconcile vendor bills, client invoices, debit/credit notes, and recorded payments.',
    preview: ['Vendor Payables', 'Client Receivables', 'Debit / Credit Adjustments'],
  },
  {
    code: 'Module I',
    icon: BarChart3,
    title: 'Reports & Audit Visibility',
    benefit: 'Analyze spend distribution, vendor performance, and order status trends with filters.',
    preview: ['Category Spend Charts', 'Vendor Share Breakdown', 'Filterable Export Views'],
  },
];

export const PlatformPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Platform Overview"
        description="Explore all 9 integrated modules of the NIDO Procurement Management Platform from Master Catalogue to Reports & Audit Visibility."
      />

      <section className="border-b border-[#E3DFF5] bg-gradient-to-b from-white to-[#F7F5FF] py-16 sm:py-20">
        <div className="nido-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="nido-eyebrow text-nido-blue">Platform Architecture</p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-1.5px] text-nido-ink sm:text-5xl">
                Nine integrated modules built for{' '}
                <span className="nido-serif-accent">end-to-end procurement</span>
              </h1>
              <p className="mt-4 text-base leading-[1.8] text-nido-muted sm:text-lg">
                Each module shares a single operational model so data flows cleanly from catalogue
                selection to purchase orders, inventory, and financial reconciliation.
              </p>
            </div>
            <Link
              to="/#workflow"
              className="inline-flex shrink-0 items-center gap-2 rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 py-3.5 text-sm font-semibold text-white shadow-cta transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Play className="h-4 w-4 fill-current" />
              Explore Workflow Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <div
              key={mod.code}
              className="flex flex-col justify-between rounded-card border border-nido-line bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nido-tint-blue text-nido-blue">
                    <mod.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-nido-soft px-2.5 py-1 text-xs font-semibold text-nido-muted">
                    {mod.code}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-nido-ink">{mod.title}</h2>
                <p className="mt-2 text-sm leading-[1.8] text-nido-muted">{mod.benefit}</p>
              </div>

              <div className="mt-5 rounded-xl border border-nido-line bg-nido-tint-mist p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-nido-muted">
                  Module Highlights
                </p>
                <ul className="mt-2 space-y-1 text-xs font-medium text-nido-ink">
                  {mod.preview.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="nido-container mt-12">
          <div className="flex flex-col items-start justify-between gap-4 rounded-card border border-nido-line bg-white p-8 shadow-card sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-nido-ink">
                Want a guided walkthrough for your organization?
              </h2>
              <p className="mt-1 text-sm text-nido-muted">
                Request a personalized session or test the workflow yourself in the sandbox.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 rounded-[9px] bg-nido-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-nido-blue"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

