import React from 'react';
import { Check, Layers, Package, Plus } from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

const CHART_HEIGHTS = ['36%', '52%', '44%', '70%', '60%', '86%', '76%', '100%'];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F9F7FF] to-[#F3F0FF]">
      {/* Ambient royal light halos */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#7C3AED]/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-[#0EA5E9]/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div className="nido-container relative grid min-h-[610px] min-[1001px]:min-h-[690px] grid-cols-1 min-[701px]:grid-cols-[1.05fr_1fr] items-center gap-[45px] min-[701px]:gap-5 min-[1001px]:gap-7 py-10 min-[701px]:py-16">
        {/* Left copy column */}
        <div>
          <p className="nido-eyebrow text-nido-ink flex items-center gap-2">
            <span className="text-[#6D28D9] text-xl leading-none" aria-hidden="true">
              ✳
            </span>
            <span>CORPORATE ESSENTIALS. CONNECTED.</span>
          </p>

          <h1 className="mt-5 mb-6 font-display text-[clamp(44px,5.1vw,78px)] font-extrabold leading-[1.08] tracking-[-2.8px] min-[1001px]:tracking-[-4px] text-nido-ink">
            Everything your
            <br />
            business{' '}
            <span className="nido-serif-accent bg-gradient-to-r from-[#6D28D9] via-[#2B3FE8] to-[#0284C7] bg-clip-text text-transparent">
              runs on.
            </span>
            <span className="ml-2 inline-block text-[19px] align-baseline text-[#6D28D9]" aria-hidden="true">
              ●
            </span>
          </h1>

          <p className="max-w-[470px] text-[16px] min-[701px]:text-[18px] leading-[1.8] text-nido-muted">
            Bring procurement, people and everyday operations into one connected workspace. Less
            chasing. More moving forward.
          </p>

          <div className="mt-7 mb-9 flex flex-wrap items-center gap-5 min-[701px]:gap-[25px]">
            <a
              href="#workflow"
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor('#workflow');
              }}
              className="inline-flex items-center justify-center gap-5 min-[701px]:gap-7 rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 min-[701px]:px-[25px] py-4 min-[701px]:py-[18px] text-[13px] min-[701px]:text-[15px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110"
            >
              <span>Step inside Nido</span>
              <Plus className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#platform"
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor('#platform');
              }}
              className="border-b border-[#a8b2c6] pb-[5px] text-[13px] min-[701px]:text-[14px] font-semibold text-nido-ink transition-colors hover:border-nido-blue hover:text-nido-blue"
            >
              Meet the platform
            </a>
          </div>

          <div className="flex items-center gap-4 text-[12px] leading-[1.7] text-nido-muted">
            <span className="flex items-center" aria-hidden="true">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] border-white bg-[#dfefc9] text-[11px] font-semibold text-[#4557a1]">
                A
              </span>
              <span className="-ml-[7px] grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] border-white bg-[#e5eaff] text-[11px] font-semibold text-[#4557a1]">
                C
              </span>
              <span className="-ml-[7px] grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] border-white bg-[#f0ddd0] text-[11px] font-semibold text-[#4557a1]">
                V
              </span>
            </span>
            <span>
              One connected experience.
              <br />
              <strong className="font-medium text-nido-ink">
                For your team, clients and vendors.
              </strong>
            </span>
          </div>
        </div>

        {/* Right workspace illustration */}
        <div
          className="relative isolate flex h-[415px] min-[701px]:h-[450px] min-[1001px]:h-[510px] items-center justify-center rounded-hero bg-gradient-to-br from-[#0B102B] via-[#1B1C5C] to-[#3E1778] ring-1 ring-white/15 shadow-[0_32px_70px_rgba(13,21,48,0.28)] mx-1 min-[701px]:mx-0"
          aria-label="NIDO Workspace preview illustration"
        >
          {/* Inner royal spotlight */}
          <div
            className="pointer-events-none absolute inset-0 rounded-hero"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 20%, rgba(14,165,233,0.24), transparent 48%), radial-gradient(circle at 18% 82%, rgba(168,85,247,0.32), transparent 52%)',
            }}
            aria-hidden="true"
          />
          {/* Grid pattern */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-hero"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '35px 35px',
            }}
            aria-hidden="true"
          />

          {/* Concentric orbit rings */}
          <div
            className="pointer-events-none absolute -z-10 h-[330px] w-[330px] min-[701px]:h-[470px] min-[701px]:w-[470px] rounded-full border border-white/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -z-10 h-[240px] w-[240px] min-[701px]:h-[350px] min-[701px]:w-[350px] rounded-full border border-nido-lime/25"
            aria-hidden="true"
          />

          <span
            className="absolute left-5 min-[701px]:left-[26px] top-5 min-[701px]:top-[30px] text-[8px] min-[701px]:text-[10px] font-semibold tracking-[2px] text-[#C8CCF0]"
            aria-hidden="true"
          >
            YOUR OPERATIONS, IN SYNC
          </span>

          {/* Top floating label */}
          <div className="absolute -right-3 min-[701px]:-right-4 top-7 min-[701px]:top-14 z-10 flex rotate-[4deg] items-center gap-2.5 rounded-xl border border-white/40 bg-white/95 backdrop-blur-md px-3 py-2.5 min-[701px]:px-[18px] min-[701px]:py-[14px] text-[10px] min-[701px]:text-[12px] font-semibold text-nido-ink shadow-floating">
            <span className="h-[7px] w-[7px] rounded-full bg-[#16A36A]" aria-hidden="true" />
            <span>One shared view</span>
          </div>

          {/* Tilted workspace preview card */}
          <div className="w-[96%] min-[701px]:w-[93%] -rotate-3 overflow-hidden rounded-xl border border-white/25 bg-white shadow-[0_32px_64px_rgba(6,9,27,0.45)]">
            <div className="flex h-12 items-center gap-4 min-[701px]:gap-5 border-b border-nido-line px-4 text-[11px] text-[#8390aa]">
              <span className="inline-flex items-center gap-1.5 font-display text-[20px] min-[701px]:text-[24px] font-bold tracking-[-1px] text-nido-blue">
                <img
                  src="/assets/nido-logo.png"
                  alt=""
                  className="h-6 w-6 min-[701px]:h-7 min-[701px]:w-7 object-contain"
                />
                <span>nido</span>
              </span>
              <span className="truncate">Workspace preview</span>
              <span className="ml-auto rounded-full bg-[#e9edfd] p-2 text-[10px] font-semibold text-nido-blue">
                NK
              </span>
            </div>

            <div className="flex min-h-[260px] min-[701px]:min-h-[300px]">
              <aside className="flex w-[80px] min-[1001px]:w-[112px] shrink-0 flex-col gap-4 min-[1001px]:gap-[22px] bg-[#f8faff] px-2 min-[1001px]:px-2.5 py-5 min-[1001px]:py-6 text-[8px] min-[1001px]:text-[10px] text-[#8290a6]">
                <b className="rounded-[5px] bg-[#e6edff] p-1.5 min-[1001px]:p-2 font-semibold text-nido-blue">
                  Overview
                </b>
                <span className="px-1">Client orders</span>
                <span className="px-1">Vendor orders</span>
                <span className="px-1">Inventory</span>
                <span className="px-1">Reports</span>
              </aside>

              <div className="min-w-0 flex-1 px-3 py-4 min-[1001px]:px-5 min-[1001px]:py-6">
                <div className="flex items-center justify-between text-[10px] text-[#7c89a2]">
                  <span>Good morning, team</span>
                  <span className="text-[18px] leading-none text-nido-blue" aria-hidden="true">
                    ✳
                  </span>
                </div>

                <h3 className="mt-0.5 mb-3.5 min-[1001px]:mb-4 font-display text-[13px] min-[1001px]:text-[16px] font-bold tracking-[-0.5px] text-nido-ink">
                  Make room for progress.
                </h3>

                <div className="mb-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-[7px] bg-nido-soft p-2.5">
                    <small className="block text-[8px] min-[1001px]:text-[9px] text-[#6e7e98]">
                      Orders to review
                    </small>
                    <strong className="mt-0.5 block font-display text-[20px] min-[1001px]:text-[25px] font-bold leading-tight text-nido-ink">
                      12
                    </strong>
                  </div>
                  <div className="rounded-[7px] bg-nido-soft p-2.5">
                    <small className="block text-[8px] min-[1001px]:text-[9px] text-[#6e7e98]">
                      In processing
                    </small>
                    <strong className="mt-0.5 block font-display text-[20px] min-[1001px]:text-[25px] font-bold leading-tight text-nido-ink">
                      08
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-b border-nido-line py-2 text-[9px]">
                  <span className="rounded-[5px] bg-nido-tint-indigo p-1.5 text-nido-blue">
                    <Package className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <b className="block truncate text-[9px] min-[1001px]:text-[10px] font-semibold text-nido-ink">
                      Workspace essentials
                    </b>
                    <small className="block text-[8px] text-[#7c89a2]">
                      Client order · Nido Alpha
                    </small>
                  </div>
                  <span className="ml-auto whitespace-nowrap rounded-[5px] bg-[#fff4d9] px-2 py-1 text-[8px] min-[1001px]:text-[10px] font-medium text-[#8e6c1d]">
                    Pending
                  </span>
                </div>

                <div className="flex items-center gap-2 border-b border-nido-line py-2 text-[9px]">
                  <span className="rounded-[5px] bg-[#f1ebff] p-1.5 text-[#8666b7]">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <b className="block truncate text-[9px] min-[1001px]:text-[10px] font-semibold text-nido-ink">
                      Software subscriptions
                    </b>
                    <small className="block text-[8px] text-[#7c89a2]">Vendor PO confirmed</small>
                  </div>
                  <span className="ml-auto whitespace-nowrap rounded-[5px] bg-nido-tint-blue px-2 py-1 text-[8px] min-[1001px]:text-[10px] font-medium text-nido-blue">
                    Processing
                  </span>
                </div>

                {/* CSS bar chart */}
                <div className="mt-3.5 mb-2 flex h-11 items-end gap-1.5" aria-hidden="true">
                  {CHART_HEIGHTS.map((height, index) => (
                    <span
                      key={height + index}
                      style={{ height }}
                      className={`flex-1 rounded-t-[4px] ${
                        (index + 1) % 3 === 0
                          ? 'bg-gradient-to-t from-[#5B21B6] to-[#2B3FE8]'
                          : 'bg-gradient-to-t from-[#C7D2FE] to-[#DDD6FE]'
                      }`}
                    />
                  ))}
                </div>
                <small className="block text-[8px] text-[#8895ad]">
                  Illustrative data · Not a live workspace
                </small>
              </div>
            </div>
          </div>

          {/* Bottom floating label */}
          <div className="absolute bottom-2 min-[701px]:bottom-[23px] left-3 min-[701px]:left-10 z-10 flex rotate-[2deg] items-center gap-2.5 rounded-xl border border-[#e3e9f7] bg-white px-3 py-2.5 min-[701px]:px-[18px] min-[701px]:py-[14px] text-[10px] min-[701px]:text-[12px] shadow-floating">
            <span
              className="grid h-7 w-7 min-[701px]:h-8 min-[701px]:w-8 place-items-center rounded-full bg-nido-lime text-nido-ink"
              aria-hidden="true"
            >
              <Check className="h-4 w-4 stroke-[2.5]" />
            </span>
            <div>
              <span className="font-semibold text-nido-ink">Every detail, connected.</span>
              <small className="mt-0.5 block text-[9px] min-[701px]:text-[10px] text-[#7e8ba2]">
                From request to fulfilment.
              </small>
            </div>
          </div>

          {/* Decorative star */}
          <div
            className="pointer-events-none absolute -bottom-5 right-1 rotate-[10deg] text-[75px] min-[701px]:text-[100px] leading-none text-nido-lime/90"
            aria-hidden="true"
          >
            ✳
          </div>
        </div>
      </div>
    </section>
  );
};
