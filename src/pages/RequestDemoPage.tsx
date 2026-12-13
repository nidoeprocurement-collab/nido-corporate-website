import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Play } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

interface DemoFormState {
  fullName: string;
  workEmail: string;
  companyName: string;
  roleTitle: string;
  phone: string;
  organizationSize: string;
  interest: string;
  notes: string;
}

const INITIAL_FORM: DemoFormState = {
  fullName: '',
  workEmail: '',
  companyName: '',
  roleTitle: '',
  phone: '',
  organizationSize: '50-200 employees',
  interest: 'Full Procurement Platform',
  notes: '',
};

export const RequestDemoPage: React.FC = () => {
  const [form, setForm] = useState<DemoFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof DemoFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail)) {
      next.workEmail = 'Please enter a valid work email address.';
    }
    if (!form.companyName.trim()) next.companyName = 'Company name is required.';
    if (!form.roleTitle.trim()) next.roleTitle = 'Role or title is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Request a Demo"
        description="Schedule a tailored demonstration of the NIDO Procurement Management Platform with NIDO Technologies."
      />

      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="nido-eyebrow text-nido-blue">Schedule a Walkthrough</p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-1.2px] text-nido-ink sm:text-4xl">
              Request a personalized <span className="nido-serif-accent">NIDO demo</span>
            </h1>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              Share your procurement priorities and our team will walk you through catalogue
              governance, multi-vendor comparison, approvals, POs, stock, and finance.
            </p>

            <div className="mt-8 rounded-card border border-nido-line bg-white p-6 shadow-card">
              <h2 className="font-display text-sm font-bold text-nido-ink">
                Prefer to explore right now?
              </h2>
              <p className="mt-1.5 text-sm text-nido-muted">
                Launch our interactive browser sandbox immediately using fictional sample data.
              </p>
              <Link
                to="/demo"
                className="mt-4 inline-flex items-center gap-2 rounded-[9px] bg-nido-tint-blue px-4 py-2.5 text-sm font-semibold text-nido-blue transition hover:bg-brand-100"
              >
                <Play className="h-4 w-4 fill-current" />
                Open Interactive Demo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[18px] border border-nido-line bg-white p-6 shadow-card sm:p-8">
              {submitted ? (
                <div className="py-8 text-center" role="status">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-success-50 text-success-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-nido-ink">
                    Demo Request Received
                  </h2>
                  <p className="mt-2 text-sm text-nido-muted">
                    Thank you, <span className="font-semibold text-nido-ink">{form.fullName}</span>.
                    Your demo inquiry for{' '}
                    <span className="font-semibold text-nido-ink">{form.companyName}</span> has
                    been recorded in this website preview.
                  </p>
                  <p className="mt-2 text-xs text-nido-muted">
                    (Frontend simulation mode — no external backend submission was sent.)
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="rounded-[9px] border border-nido-line px-4 py-2 text-sm font-semibold text-nido-ink hover:border-nido-blue hover:text-nido-blue"
                    >
                      Submit Another Request
                    </button>
                    <Link
                      to="/demo"
                      className="rounded-[9px] bg-nido-blue px-5 py-2 text-sm font-semibold text-white hover:bg-brand-600"
                    >
                      Launch Interactive Demo
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-navy-900">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g., Aarav Sharma"
                        className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="workEmail" className="block text-xs font-semibold text-navy-900">
                        Work Email *
                      </label>
                      <input
                        id="workEmail"
                        type="email"
                        value={form.workEmail}
                        onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                      {errors.workEmail && (
                        <p className="mt-1 text-xs text-red-600">{errors.workEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-navy-900">
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Organization name"
                        className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="roleTitle" className="block text-xs font-semibold text-navy-900">
                        Role / Title *
                      </label>
                      <input
                        id="roleTitle"
                        type="text"
                        value={form.roleTitle}
                        onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                        placeholder="e.g., Procurement Manager"
                        className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                      {errors.roleTitle && (
                        <p className="mt-1 text-xs text-red-600">{errors.roleTitle}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-navy-900">
                        Phone (Optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organizationSize"
                        className="block text-xs font-semibold text-navy-900"
                      >
                        Organization Size
                      </label>
                      <select
                        id="organizationSize"
                        value={form.organizationSize}
                        onChange={(e) => setForm({ ...form, organizationSize: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      >
                        <option>1-49 employees</option>
                        <option>50-200 employees</option>
                        <option>201-1,000 employees</option>
                        <option>1,000+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-xs font-semibold text-navy-900">
                      Primary Area of Interest
                    </label>
                    <select
                      id="interest"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    >
                      <option>Full Procurement Platform</option>
                      <option>Multi-Vendor Comparison & Catalogue</option>
                      <option>Approval Workflows & Purchase Orders</option>
                      <option>Inventory & Financial Reconciliation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-semibold text-navy-900">
                      Procurement Goals / Notes
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Tell us about your current procurement workflow..."
                      className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-[9px] bg-nido-blue px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-cta"
                  >
                    Submit Demo Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

