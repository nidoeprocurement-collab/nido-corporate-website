import React, { useState } from 'react';
import { Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

type WalkthroughState = 0 | 1 | 2;

const STATUS_LABELS: Record<WalkthroughState, string> = {
  0: 'Not placed',
  1: 'Pending',
  2: 'Processing',
};

const PO_REF_LABELS: Record<WalkthroughState, string> = {
  0: 'PO: Awaiting request',
  1: 'PO: Queued for review',
  2: 'PO: Linked & active',
};

const DOWNSTREAM_TEASERS = [
  {
    module: 'Approval Matrix',
    hint: 'Multi-tier policy & budget gate',
    stateText: ['Standby', 'Routing…', 'Verified'],
  },
  {
    module: 'Inventory & GRN',
    hint: 'Reserved vs. available allocation',
    stateText: ['Unallocated', 'Hold queued', 'Synced'],
  },
  {
    module: '3-Way Finance',
    hint: 'PO ↔ Vendor bill ↔ Client invoice',
    stateText: ['Idle', 'Awaiting PO', 'Matched'],
  },
] as const;

export const WorkflowWalkthroughSection: React.FC = () => {
  const [stepState, setStepState] = useState<WalkthroughState>(0);
  const [feedback, setFeedback] = useState<string>(
    'Ready when you are. Place the sample order to begin.'
  );

  const handleAdvance = () => {
    if (stepState === 0) {
      setStepState(1);
      setFeedback('Client order created. It is now Pending in the dashboard, awaiting a vendor PO.');
    } else if (stepState === 1) {
      setStepState(2);
      setFeedback('Vendor PO confirmed. The linked client order is now Processing.');
    }
  };

  const handleCancelPo = () => {
    if (stepState !== 2) return;
    setStepState(1);
    setFeedback(
      'Vendor PO cancelled. The client order is back to Pending for review and reassignment.'
    );
  };

  const handleReset = () => {
    setStepState(0);
    setFeedback('Walkthrough reset. Place the sample order to begin.');
  };

  const advanceLabel =
    stepState === 0
      ? 'Place client order'
      : stepState === 1
      ? 'Confirm vendor PO'
      : 'PO confirmed';

  return (
    <section
      id="workflow"
      className="relative overflow-hidden bg-gradient-to-br from-[#0A0F29] via-[#16194E] to-[#341566] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px] text-white"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-20 right-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="nido-container relative grid grid-cols-1 min-[701px]:grid-cols-[0.88fr_1.12fr] items-center gap-[30px] min-[701px]:gap-[35px] min-[1001px]:gap-16">
        <div>
          <p className="nido-eyebrow text-nido-lime mb-4">LESS FOLLOW-UP. MORE FLOW.</p>
          <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-white">
            See the work.
            <br />
            <span className="nido-serif-accent text-nido-lime">Move it forward.</span>
          </h2>
          <p className="mt-6 max-w-full min-[701px]:max-w-[380px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-[#C8CEEC]">
            Follow a sample order from a client request to vendor confirmation. Try a cancellation
            to see the order return to the review queue—just a glimpse of how NIDO orchestrates
            every purchase behind the scenes.
          </p>

          {/* Pipeline teaser */}
          <div className="mt-6 max-w-[390px] rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
            <div className="mb-2.5 flex items-center justify-between text-[10px] font-semibold tracking-[1.2px] text-nido-lime uppercase">
              <span>NIDO Connected Pipeline</span>
              <span className="inline-flex items-center gap-1 text-[#C8CEEC]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Preview Mode
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="rounded-md bg-white/15 px-2 py-1 font-medium text-white">
                1. Request
              </span>
              <span className="text-white/40">→</span>
              <span className="rounded-md bg-white/15 px-2 py-1 font-medium text-white">
                2. Vendor PO
              </span>
              <span className="text-white/40">→</span>
              <span className="rounded-md border border-dashed border-white/25 px-2 py-1 text-white/60">
                3. Approvals · Stock · Finance
              </span>
            </div>
          </div>

          <p className="mt-5 text-[10px] font-semibold tracking-[1px] text-[#9BA4D0]">
            INTERACTIVE DEMO · SAMPLE DATA ONLY
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-3 border-b border-nido-lime/60 pb-1 text-[13px] font-semibold text-nido-lime transition-colors hover:border-white hover:text-white"
          >
            Reset walkthrough
          </button>
        </div>

        <div className="rounded-panel border border-white/20 bg-white px-[17px] py-5 min-[701px]:p-6 min-[1001px]:p-7 text-nido-ink shadow-[0_32px_70px_rgba(5,8,25,0.52),0_0_60px_rgba(124,58,237,0.22)]">
          {/* Card header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nido-line pb-4 text-[12px] min-[701px]:text-[13px] font-semibold text-nido-ink">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#6D28D9]" aria-hidden="true" />
              <span>Order walkthrough</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-[5px] bg-[#F2EEFF] px-2 py-1 text-[9px] min-[701px]:text-[10px] font-semibold text-[#5B21B6]">
                {PO_REF_LABELS[stepState]}
              </span>
              <span className="rounded-[5px] bg-nido-tint-blue px-2 py-1 text-[9px] min-[701px]:text-[10px] font-semibold text-nido-blue">
                Nido Alpha Solutions
              </span>
            </div>
          </div>

          {/* Product & vendor context */}
          <div className="my-5 flex items-center gap-3 min-[701px]:gap-[18px]">
            <div className="grid h-[78px] w-[78px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F2EEFF] to-[#E8EEFF]">
              <svg
                viewBox="0 0 100 80"
                className="w-[65px]"
                aria-label="Laptop illustration"
                role="img"
              >
                <rect x="16" y="9" width="68" height="48" rx="5" fill="#172664" />
                <rect x="21" y="14" width="58" height="38" rx="2" fill="#d8e4ff" />
                <path d="M5 61h90l-8 9H13z" fill="#91a7eb" />
                <path d="M32 40l12-14 10 9 13-15" fill="none" stroke="#5B21B6" strokeWidth="3" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <small className="text-[8px] min-[701px]:text-[9px] font-semibold tracking-[1px] text-nido-muted">
                  SAMPLE ORDER · CO-DEMO-001
                </small>
                <span className="rounded-full bg-[#F5F3FC] px-2 py-0.5 text-[9px] font-semibold text-[#5B21B6]">
                  IT Dept · 3 vendor quotes compared
                </span>
              </div>
              <h3 className="my-1.5 font-display text-[17px] min-[701px]:text-[20px] font-bold text-nido-ink">
                Team laptop refresh
              </h3>
              <p className="text-[10px] min-[701px]:text-[12px] text-nido-muted">
                5 configured laptops · Nido Alpha Solutions
              </p>
            </div>
          </div>

          {/* Live status bar */}
          <div className="flex items-center justify-between rounded-[10px] border border-[#E6E2F6] bg-[#FAF9FF] p-3.5 text-[13px]">
            <span className="text-nido-ink font-medium">Client order status</span>
            <strong id="order-status" className="font-bold text-[#5B21B6]">
              {STATUS_LABELS[stepState]}
            </strong>
          </div>

          {/* Interactive 3 steps */}
          <div className="my-5">
            <div
              className={`flex gap-3.5 py-2 text-[13px] transition-colors ${
                stepState >= 1 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic transition-colors ${
                  stepState >= 1
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                1
              </i>
              <span>
                Client places an order
                <small className="mt-1 block text-[11px] font-normal leading-[1.7]">
                  Order appears in the dashboard as Pending.
                </small>
              </span>
            </div>

            <div
              className={`flex gap-3.5 py-2 text-[13px] transition-colors ${
                stepState === 2 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic transition-colors ${
                  stepState === 2
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                2
              </i>
              <span>
                Vendor PO is confirmed
                <small className="mt-1 block text-[11px] font-normal leading-[1.7]">
                  Linked order moves to Processing.
                </small>
              </span>
            </div>

            <div
              className={`flex gap-3.5 py-2 text-[13px] transition-colors ${
                stepState === 2 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic transition-colors ${
                  stepState === 2
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                3
              </i>
              <span>
                Keep the dashboard aligned
                <small className="mt-1 block text-[11px] font-normal leading-[1.7]">
                  Cancelled PO returns this sample order to Pending.
                </small>
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-[15px]">
            <button
              type="button"
              id="advance"
              disabled={stepState === 2}
              onClick={handleAdvance}
              className="inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-[17px] py-[13px] text-[12px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110 disabled:cursor-default disabled:opacity-65 disabled:transform-none disabled:shadow-none"
            >
              {advanceLabel}
            </button>

            <button
              type="button"
              id="cancel-po"
              disabled={stepState !== 2}
              onClick={handleCancelPo}
              className="text-[12px] font-semibold text-[#a64040] transition-colors hover:text-[#7f2828] disabled:cursor-not-allowed disabled:text-[#a8b1bf]"
            >
              Cancel vendor PO
            </button>
          </div>

          <p className="mt-3 min-h-[32px] text-[11px] leading-[1.7] text-nido-muted" aria-live="polite">
            {feedback}
          </p>

          {/* Suspense / Downstream NIDO Modules Teaser */}
          <div className="relative mt-4 overflow-hidden rounded-xl border border-[#E3DFF5] bg-[#FAF9FF] p-4">
            <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold text-nido-ink">
              <span className="inline-flex items-center gap-1.5 text-[#5B21B6]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Downstream NIDO Engine
              </span>
              <span className="text-[10px] font-medium text-nido-muted">
                Syncs automatically in live workspace
              </span>
            </div>

            <div className="relative">
              {/* Partially veiled preview rows */}
              <div className="space-y-2 select-none blur-[2.5px] opacity-65" aria-hidden="true">
                {DOWNSTREAM_TEASERS.map((row) => (
                  <div
                    key={row.module}
                    className="flex items-center justify-between rounded-lg border border-[#E6E2F6] bg-white px-3 py-2 text-[11px]"
                  >
                    <div>
                      <b className="font-semibold text-nido-ink">{row.module}</b>
                      <span className="ml-2 text-nido-muted">{row.hint}</span>
                    </div>
                    <span className="font-semibold text-[#5B21B6]">
                      {row.stateText[stepState]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Frosted suspense overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-white/55 px-3 text-center backdrop-blur-[1.5px]">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D5CCF6] bg-white px-3 py-1 text-[11px] font-semibold text-nido-ink shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                  <span>Full orchestration revealed in a private walkthrough</span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToAnchor('#contact-demo')}
                  className="mt-2 text-[11px] font-bold text-[#5B21B6] underline decoration-[#5B21B6]/40 underline-offset-4 transition-colors hover:text-nido-ink"
                >
                  Book a live walkthrough →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
