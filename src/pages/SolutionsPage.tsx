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

      <section className="border-b border-[#E3DFF5] bg-gradient-to-b from-white to-[#F7F5FF] py-16 sm:py-20">
        <div className="nido-container">
          <div className="max-w-3xl">
            <p className="nido-eyebrow text-nido-blue">Solutions</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-1.5px] text-nido-ink sm:text-5xl">
              Tailored clarity for buying teams and{' '}
              <span className="nido-serif-accent">supply partners</span>
            </h1>
            <p className="mt-4 text-base leading-[1.8] text-nido-muted sm:text-lg">
              NIDO brings structure to both sides of the procurement relationship—empowering
              businesses with control while giving vendors clear, predictable order execution.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container grid gap-8 lg:grid-cols-2">
          <div className="rounded-card border border-nido-line bg-white p-8 shadow-card">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-nido-tint-blue text-nido-blue">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-nido-ink">
              For Businesses & Clients
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-nido-muted">
              Centralize purchasing across teams, enforce budget and approval discipline, and
              maintain complete visibility over deliveries and billing.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-nido-ink">
              {[
                'Order from an approved, standardized Master Catalogue',
                'Compare vetted vendor prices, MOQs, and lead times before ordering',
                'Route requests through role-based approval checkpoints',
                'Track purchase orders, stock receipts, and client invoices in one view',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nido-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/request-demo"
              className="mt-8 inline-flex items-center gap-2 rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white shadow-cta transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Request a Business Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-card border border-nido-line bg-white p-8 shadow-card">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-nido-tint-blue text-nido-blue">
              <Truck className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-nido-ink">
              For Vendors & Suppliers
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-nido-muted">
              Collaborate with organized procurement teams through standardized product
              specifications, clear purchase orders, and transparent settlement tracking.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-nido-ink">
              {[
                'Present structured pricing, MOQs, and lead times against master SKUs',
                'Receive unambiguous, approved Purchase Orders with clear line items',
                'Align delivery schedules and goods-received verification cleanly',
                'Streamline bill submission, credit/debit notes, and payment tracking',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nido-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-[9px] border border-nido-line bg-white px-5 py-3 text-sm font-semibold text-nido-ink transition hover:border-nido-blue hover:text-nido-blue"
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

