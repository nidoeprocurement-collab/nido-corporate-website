import React, { useState } from 'react';

type WalkthroughState = 0 | 1 | 2;

const STATUS_LABELS: Record<WalkthroughState, string> = {
  0: 'Not placed',
  1: 'Pending',
  2: 'Processing',
};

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
      className="bg-gradient-to-br from-[#0A0F29] via-[#16194E] to-[#341566] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px] text-white"
    >
      <div className="nido-container grid grid-cols-1 min-[701px]:grid-cols-[0.9fr_1.1fr] items-center gap-[30px] min-[701px]:gap-[35px] min-[1001px]:gap-20">
        <div>
          <p className="nido-eyebrow text-nido-lime mb-4">LESS FOLLOW-UP. MORE FLOW.</p>
          <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-white">
            See the work.
            <br />
            <span className="nido-serif-accent text-nido-lime">Move it forward.</span>
          </h2>
          <p className="mt-6 max-w-full min-[701px]:max-w-[350px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-[#C8CEEC]">
            Follow a sample order from a client request to vendor confirmation. Try a cancellation
            to see the order return to the review queue.
          </p>
          <p className="mt-4 text-[10px] font-semibold tracking-[1px] text-[#9BA4D0]">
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

        <div className="rounded-panel border border-white/20 bg-white px-[17px] py-5 min-[701px]:p-5 min-[1001px]:p-7 text-nido-ink shadow-[0_32px_70px_rgba(5,8,25,0.52),0_0_60px_rgba(124,58,237,0.22)]">
          <div className="flex items-center justify-between border-b border-nido-line pb-5 text-[12px] min-[701px]:text-[13px] font-semibold text-nido-ink">
            <span>Order walkthrough</span>
            <span className="rounded-[5px] bg-nido-tint-blue px-2 py-1 text-[9px] min-[701px]:text-[10px] font-semibold text-nido-blue">
              Nido Alpha Solutions
            </span>
          </div>

          <div className="my-6 flex items-center gap-3 min-[701px]:gap-[18px]">
            <div className="grid h-[78px] w-[78px] shrink-0 place-items-center rounded-xl bg-nido-tint-indigo">
              <svg
                viewBox="0 0 100 80"
                className="w-[65px]"
                aria-label="Laptop illustration"
                role="img"
              >
                <rect x="16" y="9" width="68" height="48" rx="5" fill="#172664" />
                <rect x="21" y="14" width="58" height="38" rx="2" fill="#d8e4ff" />
                <path d="M5 61h90l-8 9H13z" fill="#91a7eb" />
                <path d="M32 40l12-14 10 9 13-15" fill="none" stroke="#2449ec" strokeWidth="3" />
              </svg>
            </div>
            <div>
              <small className="block text-[8px] min-[701px]:text-[9px] font-semibold tracking-[1px] text-nido-muted">
                SAMPLE ORDER · CO-DEMO-001
              </small>
              <h3 className="my-1.5 font-display text-[17px] min-[701px]:text-[20px] font-bold text-nido-ink">
                Team laptop refresh
              </h3>
              <p className="text-[10px] min-[701px]:text-[12px] text-nido-muted">
                5 configured laptops · Nido Alpha Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[8px] bg-[#f6f8fc] p-4 text-[13px]">
            <span className="text-nido-ink">Client order status</span>
            <strong id="order-status" className="font-bold text-nido-blue">
              {STATUS_LABELS[stepState]}
            </strong>
          </div>

          <div className="my-6">
            <div
              className={`flex gap-3.5 py-[9px] text-[13px] ${
                stepState >= 1 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic ${
                  stepState >= 1
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                1
              </i>
              <span>
                Client places an order
                <small className="mt-1 block text-[11px] font-normal leading-[1.8]">
                  Order appears in the dashboard as Pending.
                </small>
              </span>
            </div>

            <div
              className={`flex gap-3.5 py-[9px] text-[13px] ${
                stepState === 2 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic ${
                  stepState === 2
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                2
              </i>
              <span>
                Vendor PO is confirmed
                <small className="mt-1 block text-[11px] font-normal leading-[1.8]">
                  Linked order moves to Processing.
                </small>
              </span>
            </div>

            <div
              className={`flex gap-3.5 py-[9px] text-[13px] ${
                stepState === 2 ? 'text-nido-ink' : 'text-[#7e8ba2]'
              }`}
            >
              <i
                className={`grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full border text-[11px] not-italic ${
                  stepState === 2
                    ? 'border-nido-lime bg-nido-lime text-nido-ink font-semibold'
                    : 'border-[#d6ddeb] bg-white'
                }`}
              >
                3
              </i>
              <span>
                Keep the dashboard aligned
                <small className="mt-1 block text-[11px] font-normal leading-[1.8]">
                  Cancelled PO returns this sample order to Pending.
                </small>
              </span>
            </div>
          </div>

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

          <p className="mt-4 min-h-[36px] text-[11px] leading-[1.7] text-nido-muted" aria-live="polite">
            {feedback}
          </p>
        </div>
      </div>
    </section>
  );
};
