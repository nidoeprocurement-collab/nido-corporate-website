import React from 'react';
import { BarChart3, Layers, ShieldCheck, Sparkles } from 'lucide-react';

const STORY_STEPS = [
  {
    number: '01',
    icon: Layers,
    title: 'Organize demand',
    description:
      'Group requests by client, location, department and product specification. Use a consistent catalog to reduce ambiguous requests.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Review before commitment',
    description:
      'Check budget, approval responsibility and available inventory before confirming a vendor PO.',
  },
  {
    number: '03',
    icon: BarChart3,
    title: 'Keep the financial picture clear',
    description:
      'Distinguish requests, committed POs, completed purchases, invoices and payments so spend is counted once.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Learn from the next cycle',
    description:
      'Use spend patterns, comparable quotes and renewal reviews to inform the next purchasing decision.',
  },
];

export const PurchasingStorySection: React.FC = () => {
  return (
    <section className="bg-white py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px] border-t border-nido-line/70">
      <div className="nido-container grid grid-cols-1 min-[701px]:grid-cols-2 gap-6 min-[701px]:gap-10 min-[1001px]:gap-20 items-start">
        <div>
          <p className="nido-eyebrow text-nido-blue mb-4">
            FROM SCATTERED REQUESTS TO ORGANIZED BUYING
          </p>
          <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
            Give every purchase
            <br />
            <span className="nido-serif-accent">a place and a purpose.</span>
          </h2>
          <p className="mt-6 max-w-[420px] text-[15px] min-[701px]:text-[16px] leading-[1.9] text-nido-muted">
            Use a shared purchasing process to connect what a client needs, who approves it, what a
            vendor supplies and where the cost belongs.
          </p>
        </div>

        <div className="space-y-4">
          {STORY_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.number}
                className="flex gap-4 min-[701px]:gap-5 rounded-2xl border border-[#EAE6F8] bg-[#FAF9FF]/75 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5CCF6] hover:bg-white hover:shadow-card"
              >
                <div className="flex shrink-0 flex-col items-center gap-1.5 pt-0.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#5B21B6] to-nido-blue text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-bold tracking-wider text-[#6D28D9]">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="mb-2 font-display text-[17px] font-bold text-nido-ink">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-nido-muted">{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
