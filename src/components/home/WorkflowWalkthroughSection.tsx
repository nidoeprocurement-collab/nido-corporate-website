import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Package,
  Receipt,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

type WalkthroughState = 0 | 1 | 2;
type VendorId = 'apex' | 'metro' | 'crestline';

const STATUS_LABELS: Record<WalkthroughState, string> = {
  0: 'Not placed',
  1: 'Pending',
  2: 'Processing',
};

const PO_REF_LABELS: Record<WalkthroughState, string> = {
  0: 'PO: Awaiting order',
  1: 'PO: Preparing for vendor',
  2: 'PO: Issued to vendor',
};

const VENDOR_QUOTES: ReadonlyArray<{
  id: VendorId;
  name: string;
  tag: string;
}> = [
  { id: 'apex', name: 'Apex Systems', tag: '3d lead · Verified' },
  { id: 'metro', name: 'Metro Tech', tag: '2d lead · MOQ 2' },
  { id: 'crestline', name: 'Crestline Co.', tag: 'Net-30 · Authorized' },
];

const PROCESS_STEPS = [
  { step: '01', label: 'Shop & Vendor Pick', desc: 'Client selects product + vendor', activeAt: 0 },
  { step: '02', label: 'Client Places Order', desc: 'Submitted from Shop', activeAt: 1 },
  { step: '03', label: 'Received by NIDO', desc: 'Order logged at NIDO hub', activeAt: 1 },
  { step: '04', label: 'PO to Selected Vendor', desc: 'NIDO raises PO to vendor', activeAt: 2 },
  { step: '05', label: 'NIDO GRN Check', desc: 'Received at NIDO & passes GRN', locked: true },
  { step: '06', label: 'Dispatched to Client', desc: 'Moves from NIDO to client', locked: true },
] as const;

const VEILED_MODULES = [
  {
    icon: ClipboardCheck,
    title: 'NIDO GRN Inspection',
    metric: 'Qty & Quality Pass Gate at NIDO',
    statuses: ['Standby', 'Scheduled', 'Awaiting arrival'],
  },
  {
    icon: Package,
    title: 'NIDO → Client Dispatch',
    metric: 'Release after GRN Pass',
    statuses: ['Idle', 'Queued', 'Armed post-GRN'],
  },
  {
    icon: Receipt,
    title: '3-Way Finance Match',
    metric: 'PO ↔ Vendor Bill ↔ Client Invoice',
    statuses: ['Standby', 'Drafting', 'Linked (₹•••,•••)'],
  },
  {
    icon: FileCheck2,
    title: 'Audit & Role Ledger',
    metric: 'GST · HSN · Approval Trail',
    statuses: ['Ready', 'Logging…', 'Traceable'],
  },
] as const;

export const WorkflowWalkthroughSection: React.FC = () => {
  const [stepState, setStepState] = useState<WalkthroughState>(0);
  const [selectedVendorId, setSelectedVendorId] = useState<VendorId>('apex');
  const [feedback, setFeedback] = useState<string>(
    'Select a vendor in the Shop view and place the client order to begin.'
  );

  const selectedVendor =
    VENDOR_QUOTES.find((v) => v.id === selectedVendorId) ?? VENDOR_QUOTES[0];

  const handleVendorSelect = (vendorId: VendorId) => {
    setSelectedVendorId(vendorId);
    const vendorName = VENDOR_QUOTES.find((v) => v.id === vendorId)?.name ?? 'Apex Systems';
    if (stepState === 0) {
      setFeedback(`Selected ${vendorName} for Team laptop refresh. Place client order when ready.`);
    } else if (stepState === 1) {
      setFeedback(`Updated selected vendor to ${vendorName}. Confirm vendor PO to raise it.`);
    }
  };

  const handleAdvance = () => {
    if (stepState === 0) {
      setStepState(1);
      setFeedback(
        `Client placed order CO-DEMO-001 with ${selectedVendor.name}. Order is now received by NIDO (Pending).`
      );
    } else if (stepState === 1) {
      setStepState(2);
      setFeedback(
        `NIDO raised & confirmed PO to ${selectedVendor.name}. Next in NIDO: goods arrive at NIDO, pass GRN, and move to the client.`
      );
    }
  };

  const handleCancelPo = () => {
    if (stepState !== 2) return;
    setStepState(1);
    setFeedback(
      'Vendor PO cancelled. The client order returns to NIDO review (Pending) for reassignment.'
    );
  };

  const handleReset = () => {
    setStepState(0);
    setSelectedVendorId('apex');
    setFeedback('Walkthrough reset. Select a vendor in the Shop view and place the order to begin.');
  };

  const advanceLabel =
    stepState === 0
      ? 'Place client order'
      : stepState === 1
      ? 'Confirm vendor PO'
      : 'PO confirmed';

  const portalSyncCards = [
    {
      icon: Building2,
      portal: '1. Client (Shop & Order)',
      actor: 'Nido Alpha Solutions',
      stateText:
        stepState === 0
          ? `Shop: Selected 5 configured laptops + ${selectedVendor.name}`
          : stepState === 1
          ? `Order CO-DEMO-001 placed with ${selectedVendor.name} · Sent to NIDO`
          : `Order Processing · Tracking PO with ${selectedVendor.name} → awaiting NIDO delivery`,
    },
    {
      icon: ShieldCheck,
      portal: '2. NIDO Hub (PO, GRN & Dispatch)',
      actor: 'Central NIDO Platform',
      stateText:
        stepState === 0
          ? 'Waiting for client to submit order from Shop'
          : stepState === 1
          ? `Order received by NIDO · Preparing PO for ${selectedVendor.name}`
          : `PO raised to ${selectedVendor.name} · Next: Receive at NIDO → Pass GRN → Move to client`,
    },
    {
      icon: Truck,
      portal: '3. Selected Vendor Portal',
      actor: selectedVendor.name,
      stateText:
        stepState === 0
          ? `Listed on Shop · Offer active for client selection`
          : stepState === 1
          ? `Chosen by client on Shop · Standby for NIDO PO`
          : `PO received from NIDO · Fulfilling & shipping to NIDO hub for GRN`,
    },
  ];

  return (
    <section
      id="workflow"
      className="relative overflow-hidden bg-gradient-to-br from-[#0A0F29] via-[#16194E] to-[#341566] py-[60px] min-[701px]:py-[80px] min-[1001px]:py-[104px] text-white"
    >
      {/* Ambient royal lighting */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-[#0EA5E9]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="nido-container relative">
        {/* Top narrative + 6-step clear NIDO process map */}
        <div className="mb-10 flex flex-col gap-7">
          <div className="flex flex-col min-[1001px]:flex-row min-[1001px]:items-end justify-between gap-6">
            <div>
              <p className="nido-eyebrow text-nido-lime mb-4">LESS FOLLOW-UP. MORE FLOW.</p>
              <h2 className="font-display text-[38px] min-[701px]:text-[42px] min-[1001px]:text-[48px] font-bold leading-[1.14] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-white">
                See the work.
                <br />
                <span className="nido-serif-accent text-nido-lime">Move it forward.</span>
              </h2>
            </div>

            <div className="max-w-[520px]">
              <p className="text-[15px] min-[701px]:text-[16px] leading-[1.8] text-[#C8CEEC]">
                From the Shop page where a client picks a product and vendor, through NIDO raising
                the PO, receiving goods, passing GRN, and dispatching to the client—see how every
                step stays connected while deeper controls remain veiled until your live demo.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="text-[10px] font-semibold tracking-[1px] text-[#9BA4D0]">
                  INTERACTIVE DEMO · SAMPLE DATA ONLY
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="border-b border-nido-lime/60 pb-0.5 text-[12px] font-semibold text-nido-lime transition-colors hover:border-white hover:text-white"
                >
                  Reset walkthrough
                </button>
              </div>
            </div>
          </div>

          {/* 6-Step Visual Process Map */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-4 min-[701px]:p-5 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between text-[10px] font-semibold tracking-[1.2px] text-nido-lime uppercase">
              <span>How NIDO Moves Every Order (Shop → NIDO Hub → Vendor → GRN → Client)</span>
              <span className="hidden min-[701px]:inline text-[#C8CEEC]">
                Steps 01–04 Interactive · Steps 05–06 Previewed
              </span>
            </div>

            <div className="grid grid-cols-2 min-[701px]:grid-cols-3 min-[1001px]:grid-cols-6 gap-2.5">
              {PROCESS_STEPS.map((item) => {
                const isLocked = 'locked' in item && item.locked;
                const isLit = !isLocked && 'activeAt' in item && stepState >= item.activeAt;
                return (
                  <div
                    key={item.step}
                    className={`rounded-xl border px-3 py-2.5 text-[11px] transition-all ${
                      isLocked
                        ? 'border-dashed border-white/25 bg-white/[0.03] text-white/60'
                        : isLit
                        ? 'border-nido-lime/60 bg-white/15 text-white shadow-sm'
                        : 'border-white/10 bg-white/[0.04] text-white/65'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className={isLit ? 'text-nido-lime' : ''}>{item.step}</span>
                      {isLocked ? (
                        <Lock className="h-3 w-3 text-nido-lime/70" aria-hidden="true" />
                      ) : (
                        <CheckCircle2
                          className={`h-3 w-3 ${isLit ? 'text-nido-lime' : 'text-white/25'}`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-1 font-semibold leading-snug text-white">{item.label}</p>
                    <p className="mt-0.5 text-[10px] leading-snug text-[#B8C0E6]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Interactive NIDO Command Model */}
        <div className="grid grid-cols-1 min-[1001px]:grid-cols-[1.04fr_0.96fr] items-stretch gap-6 min-[1001px]:gap-8">
          {/* Left: Shop Selection + Order & PO Control Card */}
          <div className="flex flex-col justify-between rounded-panel border border-white/20 bg-white px-5 py-6 min-[701px]:p-7 text-nido-ink shadow-[0_32px_70px_rgba(5,8,25,0.52),0_0_60px_rgba(124,58,237,0.22)]">
            <div>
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

              {/* Product & SKU header */}
              <div className="my-5 flex items-center gap-3.5 min-[701px]:gap-[18px]">
                <div className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F2EEFF] to-[#E8EEFF]">
                  <svg
                    viewBox="0 0 100 80"
                    className="w-[62px]"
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
                    <small className="text-[9px] font-semibold tracking-[1px] text-nido-muted">
                      SAMPLE ORDER · CO-DEMO-001
                    </small>
                    <span className="rounded-full bg-[#F5F3FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#5B21B6]">
                      Shop Item · {selectedVendor.name}
                    </span>
                  </div>
                  <h3 className="my-1 font-display text-[18px] min-[701px]:text-[20px] font-bold text-nido-ink">
                    Team laptop refresh
                  </h3>
                  <p className="text-[11px] min-[701px]:text-[12px] text-nido-muted">
                    5 configured laptops · Nido Alpha Solutions
                  </p>
                </div>
              </div>

              {/* Interactive Shop Vendor Selection */}
              <div className="mb-4 rounded-xl border border-[#E6E2F6] bg-[#FAF9FF] p-3.5">
                <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[1px] text-nido-muted">
                  <span className="inline-flex items-center gap-1.5 text-[#5B21B6]">
                    <Store className="h-3.5 w-3.5" aria-hidden="true" />
                    Shop Page: Choose Vendor for Product
                  </span>
                  <span>Pricing masked</span>
                </div>
                <div className="grid grid-cols-1 min-[701px]:grid-cols-3 gap-2">
                  {VENDOR_QUOTES.map((q) => {
                    const isSelected = q.id === selectedVendorId;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        disabled={stepState === 2}
                        aria-pressed={isSelected}
                        onClick={() => handleVendorSelect(q.id)}
                        className={`rounded-lg border px-2.5 py-2 text-left text-[11px] transition-all disabled:cursor-not-allowed ${
                          isSelected
                            ? 'border-[#6D28D9] bg-white shadow-sm ring-1 ring-[#6D28D9]/25'
                            : 'border-[#E6E2F6] bg-white/60 text-nido-muted hover:border-[#B9ACEF] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold text-nido-ink">
                          <span className="truncate">{q.name}</span>
                          <span className="text-[10px] text-[#5B21B6]">₹••,•••</span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-nido-muted">
                          {isSelected ? 'Selected vendor' : q.tag}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Status Bar */}
              <div className="flex items-center justify-between rounded-[10px] border border-[#E6E2F6] bg-[#FAF9FF] p-3.5 text-[13px]">
                <span className="font-medium text-nido-ink">Client order status</span>
                <strong id="order-status" className="font-bold text-[#5B21B6]">
                  {STATUS_LABELS[stepState]}
                </strong>
              </div>

              {/* Interactive 3 Steps */}
              <div className="my-4">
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
                    Client selects {selectedVendor.name} &amp; places order
                    <small className="mt-0.5 block text-[11px] font-normal leading-[1.6]">
                      Order is received by NIDO as Pending.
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
                    NIDO raises PO to {selectedVendor.name}
                    <small className="mt-0.5 block text-[11px] font-normal leading-[1.6]">
                      Linked order moves to Processing; vendor delivers to NIDO for GRN.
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
                    GRN check at NIDO → Dispatched to client
                    <small className="mt-0.5 block text-[11px] font-normal leading-[1.6]">
                      Passed GRN releases shipment to client; cancelled PO returns order to Pending.
                    </small>
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-[15px]">
                <button
                  type="button"
                  id="advance"
                  disabled={stepState === 2}
                  onClick={handleAdvance}
                  className="inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-[18px] py-[13px] text-[12px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110 disabled:cursor-default disabled:opacity-65 disabled:transform-none disabled:shadow-none"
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

              <p
                className="mt-3 min-h-[28px] text-[11px] leading-[1.6] text-nido-muted"
                aria-live="polite"
              >
                {feedback}
              </p>
            </div>
          </div>

          {/* Right: Live 3-Party NIDO Flow + Veiled GRN & Finance Engine */}
          <div className="flex flex-col justify-between gap-5 rounded-panel border border-white/15 bg-white/[0.06] p-5 min-[701px]:p-6 backdrop-blur-md">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-nido-lime">
                  Live NIDO Coordination Flow
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-[#D8DDF7]">
                  Client ↔ NIDO ↔ Vendor
                </span>
              </div>

              <div className="space-y-3">
                {portalSyncCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.portal}
                      className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.06] p-3.5 transition-all"
                    >
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-nido-lime"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display text-[13px] font-bold text-white">
                            {item.portal}
                          </h4>
                          <span className="text-[10px] text-[#A8B2DC]">{item.actor}</span>
                        </div>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#E2E6F8]">
                          {item.stateText}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Veiled Downstream NIDO Engine (Suspense Curtain) */}
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#080C22]/70 p-4 min-[701px]:p-5">
              <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-nido-lime">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Downstream NIDO Engine
                </span>
                <span className="text-[10px] text-[#A8B2DC]">
                  GRN · Dispatch · Finance
                </span>
              </div>

              <div className="relative">
                <div
                  className="grid grid-cols-1 min-[701px]:grid-cols-2 gap-2.5 select-none blur-[3px] opacity-60"
                  aria-hidden="true"
                >
                  {VEILED_MODULES.map((mod) => {
                    const ModIcon = mod.icon;
                    return (
                      <div
                        key={mod.title}
                        className="rounded-lg border border-white/10 bg-white/[0.06] p-3 text-[11px]"
                      >
                        <div className="flex items-center justify-between gap-1 text-white">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <ModIcon className="h-3.5 w-3.5 text-nido-lime" />
                            {mod.title}
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] text-[#B8C0E6]">{mod.metric}</p>
                        <span className="mt-1.5 inline-block text-[10px] font-semibold text-nido-lime">
                          {mod.statuses[stepState]}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Frosted suspense overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[#0A0F29]/55 px-4 text-center backdrop-blur-[2px]">
                  <div className="inline-flex items-center gap-2 rounded-full border border-nido-lime/40 bg-[#0D1530]/95 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                    <ShieldCheck className="h-3.5 w-3.5 text-nido-lime" aria-hidden="true" />
                    <span>See live GRN, client dispatch &amp; 3-way finance in a private demo</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor('#contact-demo')}
                    className="mt-3 rounded-lg bg-gradient-to-r from-[#EAD28B] to-[#F5E3AC] px-4 py-2 text-[11px] font-bold text-[#0A0F29] shadow-md transition hover:-translate-y-0.5 hover:brightness-105"
                  >
                    Book a live walkthrough →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
