import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

export const ClosingCtaSection: React.FC = () => {
  return (
    <div className="bg-white pb-[30px] min-[701px]:pb-[50px]">
      <section className="relative mx-[4%] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0D1530] via-[#212B8A] to-[#4C1D95] px-5 py-[55px] min-[701px]:px-6 min-[701px]:py-[70px] text-center text-white shadow-elevated">
        <div
          className="pointer-events-none absolute -left-[85px] min-[701px]:-left-[80px] min-[1001px]:-left-[40px] top-[55px] min-[1001px]:top-[20px] rotate-[20deg] text-[170px] min-[701px]:text-[230px] min-[1001px]:text-[300px] leading-none text-white/10"
          aria-hidden="true"
        >
          ✳
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="nido-eyebrow text-nido-lime text-[10px] mb-4">
            MAKE SPACE FOR WHAT’S NEXT
          </p>
          <h2 className="mb-7 font-display text-[42px] min-[701px]:text-[52px] min-[1001px]:text-[62px] font-bold leading-[1.1] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-white">
            A more connected
            <br />
            way to <span className="nido-serif-accent">work.</span>
          </h2>

          <div className="flex flex-col items-center gap-4">
            <a
              href="#workflow"
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor('#workflow');
              }}
              className="inline-flex items-center justify-center gap-6 rounded-[9px] bg-nido-lime px-6 py-4 text-[14px] font-semibold text-nido-ink transition duration-200 hover:-translate-y-[3px] hover:shadow-cta"
            >
              <span>Experience Nido</span>
              <Plus className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="text-[12px] text-[#c9d4ff]">
              Explore the workflow. See the possibilities.
            </p>

            <Link
              to="/request-demo"
              className="inline-flex items-center justify-center rounded-[9px] border border-white/30 bg-white/10 px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-white/20"
            >
              Request a personal demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
