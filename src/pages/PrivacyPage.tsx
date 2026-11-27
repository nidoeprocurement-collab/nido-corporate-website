import React from 'react';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy placeholder for NIDO Technologies corporate website."
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl rounded-2xl border border-surface-border bg-white p-8 shadow-card sm:p-10">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-500">
            Policy Placeholder — Legal Review Recommended
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy-900">Privacy Policy</h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            This corporate website (https://nidotechnologies.in) operates as a static public
            informational and demonstration showcase for NIDO Technologies. The interactive demo
            uses fictional sample data stored locally in your browser session and does not connect
            to production customer databases.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            Before connecting live form endpoints or analytics, NIDO Technologies should replace
            this placeholder with its finalized legal privacy notice covering data collection,
            retention, and contact procedures.
          </p>
        </div>
      </section>
    </>
  );
};

