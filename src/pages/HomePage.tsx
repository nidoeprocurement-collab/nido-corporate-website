import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Layers,
  Package,
  Play,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroDashboardPreview } from '../components/HeroDashboardPreview';
import { CLIENT_LOGIN_URL } from '../components/Navbar';

const CHALLENGES = [
  {
    title: 'Fragmented Spreadsheets & Emails',
    description:
      'Replace scattered requisition sheets and email threads with a single, structured procurement workflow.',
  },
  {
    title: 'Uncontrolled & Unapproved Spend',
    description:
      'Enforce role-based approval gates before any purchase order is issued to a vendor.',
  },
  {
    title: 'Opaque Vendor Pricing',
    description:
      'Compare unit prices, minimum order quantities, lead times, and stock across approved vendors side by side.',
  },
  {
    title: 'Disconnected Stock & Finance',
    description:
      'Link purchase orders directly to inventory movements, vendor bills, client invoices, and payment balances.',
  },
];

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'Master Catalogue Governance',
    description:
      'Centralize approved SKUs, categories, specifications, and tax rates so teams order standardized items.',
  },
  {
    icon: ShoppingCart,
    title: 'Multi-Vendor Shop & Cart',
    description:
      'Browse standardized items, compare vendor offers, switch suppliers, and submit structured order requests.',
  },
  {
    icon: ClipboardCheck,
    title: 'Configurable Approvals',
    description:
      'Route orders through authorized approvers with full decision history before purchase orders are generated.',
  },
  {
    icon: FileCheck2,
    title: 'Purchase Order Lifecycle',
    description:
      'Generate numbered purchase orders automatically upon approval with printable and reviewable document views.',
  },
  {
    icon: Package,
    title: 'Real-Time Stock Visibility',
    description:
      'Track physical, reserved, available, received, delivered, rejected, and damaged stock quantities clearly.',
  },
  {
    icon: Receipt,
    title: 'Financial Reconciliation',
    description:
      'Manage vendor bills, client invoices, debit/credit notes, recorded payments, and outstanding balances.',
  },
];

const PIPELINE_STEPS = [
  { step: '01', label: 'Master Catalogue' },
  { step: '02', label: 'Vendor Comparison' },
  { step: '03', label: 'Order Request' },
  { step: '04', label: 'Approval Gate' },
  { step: '05', label: 'Purchase Order' },
  { step: '06', label: 'Stock & Finance' },
];

export const HomePage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Intelligent Procurement. Complete Business Control."
        description="NIDO Technologies delivers the NIDO Procurement Management Platform — unifying catalogues, multi-vendor comparison, approvals, purchase orders, inventory, and finance."
      />

      {/* Section 1: Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50/40 to-surface-bg py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-500">
              NIDO Procurement Management Platform
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Intelligent Procurement. Complete Business Control.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              NIDO Technologies brings master catalogues, multi-vendor comparison, approval
              governance, purchase orders, inventory tracking, and financial reconciliation
              together in one disciplined platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
              >
                <Play className="h-4 w-4 fill-current" />
                Explore Interactive Demo
              </Link>
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CLIENT_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-500"
              >
                Client Login
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroDashboardPreview />
          </div>
        </div>
      </section>

      {/* Section 2: Procurement Challenges Solved */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
              Why Organizations Adopt NIDO
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Built to eliminate procurement friction and blind spots
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Growing organizations outgrow ad-hoc spreadsheets quickly. NIDO introduces clear
              accountability across every stage of purchasing.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHALLENGES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-surface-border bg-white p-6 shadow-card"
              >
                <h3 className="font-display text-base font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: End-to-End Platform Architecture Overview */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-400">
                Connected Architecture
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                One continuous flow from catalogue to financial settlement
              </h2>
            </div>
            <Link
              to="/platform"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-100 hover:text-white"
            >
              View all 9 platform modules
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/10 bg-navy-800/70 p-4"
              >
                <span className="text-xs font-bold text-brand-400">STEP {item.step}</span>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Key Platform Capabilities */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Structured control across every procurement function
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-surface-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                  <cap.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 & 6: Multi-Vendor Comparison & Approval Governance */}
      <section className="border-y border-surface-border bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-surface-border bg-surface-bg p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-500">
              Multi-Vendor Intelligence
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
              Compare supplier pricing, lead time, and MOQ before ordering
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Instead of guessing which vendor offers better terms, buyers see every approved
              vendor offer mapped to the same master SKU—complete with unit price, tax rate,
              minimum order quantity, and stock availability.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-primary">
              {[
                'Side-by-side vendor offer comparison per master item',
                'Switch selected vendor directly inside the shopping cart',
                'Transparent subtotal, GST/tax, and total calculation',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface-bg p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-500">
              Approval Governance
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
              Enforce policy checks before purchase orders are issued
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Every submitted order enters a structured approval queue. Authorized reviewers can
              inspect line items, vendor selection, and financial totals before approving or
              rejecting with complete traceability.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-primary">
              {[
                'Role-based separation between requesters and approvers',
                'Automatic Purchase Order generation on approval',
                'Clear status tracking across Orders, Approvals, and POs',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 7: Inventory & Financial Reconciliation */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
              Operational & Financial Visibility
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Keep warehouse stock and finance teams aligned
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Procurement does not end when a purchase order is raised. NIDO tracks goods
              received, delivered, reserved, rejected, and damaged alongside vendor bills,
              client invoices, credit/debit adjustments, and payment records.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-brand-500 hover:text-brand-500"
              >
                Explore All Features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                icon: Package,
                title: 'Stock State Breakdown',
                detail: 'Monitor physical, reserved, available, received, and damaged units.',
              },
              {
                icon: Receipt,
                title: 'Bills & Client Invoices',
                detail: 'Track vendor payables and client receivables against approved orders.',
              },
              {
                icon: BarChart3,
                title: 'Spend & Vendor Analytics',
                detail: 'Filter spend by category, client, vendor, and operational status.',
              },
              {
                icon: ShieldCheck,
                title: 'Audit-Ready Trail',
                detail: 'Maintain structured document references across Orders, POs, and Bills.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
              >
                <card.icon className="h-5 w-5 text-brand-500" />
                <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Interactive Demo Showcase Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-brand-600 p-8 text-white shadow-elevated sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100">
                Live Frontend Sandbox
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
                Experience the NIDO workflow in our Interactive Demo
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                Browse the sample catalogue, compare fictional vendors, place a demo order,
                approve it into a Purchase Order, inspect stock movements, and review financial
                reports—right in your browser.
              </p>
            </div>
            <Link
              to="/demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-900 shadow-sm transition hover:bg-brand-50"
            >
              <Play className="h-4 w-4 fill-current text-brand-500" />
              Launch Interactive Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Who NIDO Serves */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
              Who NIDO Serves
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Designed for procurement teams and organized supply partners
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                Businesses & Enterprise Clients
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Standardize purchasing across departments and client organizations with controlled
                catalogues, multi-level approvals, PO governance, and finance visibility.
              </p>
              <Link
                to="/solutions"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600"
              >
                Explore Client Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <Truck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                Vendors & Supply Partners
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Participate in structured procurement operations with clear SKU specifications,
                transparent PO terms, delivery tracking, and organized billing reconciliation.
              </p>
              <Link
                to="/solutions"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600"
              >
                Explore Vendor Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Final Conversion CTA */}
      <section className="border-t border-surface-border bg-white py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">
            Ready to bring structure to your procurement operations?
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-secondary">
            Schedule a tailored walkthrough with the NIDO Technologies team or explore the
            interactive platform sandbox immediately.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-500"
            >
              Client Login
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

