import React from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'A view that fits the role',
    description:
      'Give clients, vendors and internal teams relevant entry points, with permissions defined around their work.',
  },
  {
    icon: Layers,
    title: 'Context across the journey',
    description:
      'Keep product configurations, client requests and vendor orders connected throughout the workflow.',
  },
  {
    icon: Sparkles,
    title: 'Room for the everyday details',
    description:
      'Make space for service tickets, renewals, inventory and reporting alongside procurement.',
  },
];

export const PrinciplesSection: React.FC = () => {
  return (
    <section className="bg-white pt-6 pb-[60px] min-[701px]:pt-10 min-[701px]:pb-[75px] min-[1001px]:pb-[100px]">
      <div className="nido-container grid grid-cols-1 min-[701px]:grid-cols-2 gap-6 min-[701px]:gap-10 min-[1001px]:gap-[100px]">
        <div>
          <span className="nido-eyebrow text-[#6D28D9] block mb-4">THOUGHTFUL BY DESIGN</span>
          <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
            Clarity is a
            <br />
            <span className="nido-serif-accent">business advantage.</span>
          </h2>
        </div>

        <div>
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex gap-5 border-b border-[#E4E0F5] py-5 first:pt-0"
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F2EEFF] text-[#5B21B6]"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="mb-2 font-display text-[17px] font-bold text-nido-ink">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-nido-muted">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
