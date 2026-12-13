import React from 'react';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy placeholder for NIDO Technologies corporate website."
      />
      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container">
          <div className="mx-auto max-w-4xl rounded-[18px] border border-nido-line bg-white p-8 shadow-card sm:p-10">
            <span className="inline-block rounded-full bg-nido-tint-blue px-3 py-1 text-xs font-semibold text-nido-blue">
              Policy Placeholder — Legal Review Recommended
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-1px] text-nido-ink">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              This corporate website (https://nidotechnologies.in) operates as a static public
              informational and demonstration showcase for NIDO Technologies. The interactive demo
              uses fictional sample data stored locally in your browser session and does not connect
              to production customer databases.
            </p>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              Before connecting live form endpoints or analytics, NIDO Technologies should replace
              this placeholder with its finalized legal privacy notice covering data collection,
              retention, and contact procedures.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

