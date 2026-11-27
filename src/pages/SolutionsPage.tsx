import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Truck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const SolutionsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Solutions"
        description="Discover how NIDO Technologies supports both buying organizations and supply partners with structured procurement operations."
      />

      <section className="border-b border-surface-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">Solutions</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Tailored clarity for buying teams and supply partners
            </h1>
            <p className="mt-4 text-base text-ink-secondary sm:text-lg">
              NIDO brings structure to both sides of the procurement relationship—empowering
              businesses with control while giving vendors clear, predictable order execution.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-card">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
              For Businesses & Clients
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Centralize purchasing across teams, enforce budget and approval discipline, and
              maintain complete visibility over deliveries and billing.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-primary">
              {[
                'Order from an approved, standardized Master Catalogue',
                'Compare vetted vendor prices, MOQs, and lead times before ordering',
                'Route requests through role-based approval checkpoints',
                'Track purchase orders, stock receipts, and client invoices in one view',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/request-demo"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Request a Business Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-surface-border bg-white p-8 shadow-card">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
              <Truck className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
              For Vendors & Suppliers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Collaborate with organized procurement teams through standardized product
              specifications, clear purchase orders, and transparent settlement tracking.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-primary">
              {[
                'Present structured pricing, MOQs, and lead times against master SKUs',
                'Receive unambiguous, approved Purchase Orders with clear line items',
                'Align delivery schedules and goods-received verification cleanly',
                'Streamline bill submission, credit/debit notes, and payment tracking',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-brand-500 hover:text-brand-500"
            >
              Partner With NIDO
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

