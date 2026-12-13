import React from 'react';
import { SeoHead } from '../components/SeoHead';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Terms and Conditions"
        description="Terms and Conditions placeholder for NIDO Technologies corporate website."
      />
      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container">
          <div className="mx-auto max-w-4xl rounded-[18px] border border-nido-line bg-white p-8 shadow-card sm:p-10">
            <span className="inline-block rounded-full bg-nido-tint-blue px-3 py-1 text-xs font-semibold text-nido-blue">
              Terms Placeholder — Legal Review Recommended
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-1px] text-nido-ink">
              Terms and Conditions
            </h1>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              Information presented on https://nidotechnologies.in is provided for general corporate
              and product demonstration purposes. All pricing, vendors, clients, purchase orders,
              stock numbers, and financial records displayed in the Interactive Demo are fictional
              illustrations only.
            </p>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              Access to live production procurement workspaces at https://app.nidotechnologies.in is
              governed by separate customer agreements. Replace this placeholder with finalized legal
              terms prior to general publication.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

