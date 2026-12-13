import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  Check,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Layers,
  Package,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
} from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

type ModuleKey = 'catalog' | 'orders' | 'operations' | 'insights';

interface ModuleItem {
  key: ModuleKey;
  title: string;
  summary: string;
  linkLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  detailKicker: string;
  detailTitle: string;
  detailCopy: string;
  detailTags: string;
}

const MODULES: ModuleItem[] = [
  {
    key: 'catalog',
    title: 'Catalog & procurement',
    summary: 'Physical products, digital subscriptions and configurable essentials.',
    linkLabel: 'Explore catalog',
    icon: Layers,
    detailKicker: 'A BETTER STARTING POINT',
    detailTitle: 'The right essentials. The right configuration.',
    detailCopy:
      'Explore master, client and vendor catalogs. Compare vendor pricing and choose product variations before a request becomes an order.',
    detailTags: 'Physical products / Digital products / Configurations',
  },
  {
    key: 'orders',
    title: 'Orders & vendors',
    summary: 'Connect client requests, vendor purchase orders and fulfilment.',
    linkLabel: 'Explore orders',
    icon: ShoppingBag,
    detailKicker: 'FROM REQUEST TO FULFILMENT',
    detailTitle: 'Keep client requests and vendor commitments connected.',
    detailCopy:
      'Follow client orders alongside their linked vendor purchase orders. Make status changes visible so the team knows what needs attention next.',
    detailTags: 'Client orders / Vendor POs / Status visibility',
  },
  {
    key: 'operations',
    title: 'Services & operations',
    summary: 'Bring service requests, support and inventory into focus.',
    linkLabel: 'Explore operations',
    icon: Package,
    detailKicker: 'THE WORK BEYOND THE ORDER',
    detailTitle: 'Make everyday operations easier to follow.',
    detailCopy:
      'Bring service requests and support tickets into the workflow. Track inventory as available, assigned, reserved or under repair, within the relevant client workspace.',
    detailTags: 'Services / Support / Client inventory',
  },
  {
    key: 'insights',
    title: 'People & visibility',
    summary: 'Role-based workspaces, team routing and module-level reporting.',
    linkLabel: 'Explore visibility',
    icon: BarChart3,
    detailKicker: 'THE RIGHT VIEW FOR THE RIGHT PERSON',
    detailTitle: 'Give every stakeholder a focused workspace.',
    detailCopy:
      'Define access around internal teams, clients and vendors. Plan analyst assignment by department and client, with reporting across the relevant modules.',
    detailTags: 'Roles & permissions / Assignment / Reports',
  },
];

interface CapabilityCardItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  bullets: readonly string[];
}

const CAPABILITIES: readonly CapabilityCardItem[] = [
  {
    icon: Layers,
    title: 'Master Catalogue Control',
    bullets: ['Standardized SKU registry', 'Category & unit management', 'Centralized GST/tax rates'],
  },
  {
    icon: Store,
    title: 'Multi-Vendor Sourcing',
    bullets: [
      'Multiple vendor offers per SKU',
      'Lead-time & MOQ visibility',
      'Stock availability checks',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'Guided Shopping & Cart',
    bullets: [
      'Category & keyword search',
      'In-cart quantity adjustments',
      'One-click vendor switching',
    ],
  },
  {
    icon: Building2,
    title: 'Client Organization Mapping',
    bullets: [
      'Multi-client order tagging',
      'Client-specific delivery context',
      'Consolidated order history',
    ],
  },
  {
    icon: Clock,
    title: 'Order Request Lifecycle',
    bullets: [
      'Structured order numbering',
      'Pending Approval status tracking',
      'Itemized subtotal & tax view',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Role-Based Approvals',
    bullets: [
      'Dedicated approval queue',
      'Approve or reject with reason',
      'Clear requester/approver separation',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Automated Purchase Orders',
    bullets: [
      'PO creation upon approval',
      'Vendor-aligned PO line items',
      'Printable PO document view',
    ],
  },
  {
    icon: Package,
    title: 'Inventory & Stock States',
    bullets: [
      'Physical, reserved & available counts',
      'Received & delivered tracking',
      'Rejected & damaged logs',
    ],
  },
  {
    icon: Receipt,
    title: 'Vendor Bills & Payables',
    bullets: [
      'Bill tracking against POs',
      'Payment status visibility',
      'Outstanding payable balances',
    ],
  },
  {
    icon: Receipt,
    title: 'Client Invoices & Adjustments',
    bullets: [
      'Invoice generation tracking',
      'Debit & credit note records',
      'Payment & balance reconciliation',
    ],
  },
  {
    icon: BarChart3,
    title: 'Spend & Operational Reporting',
    bullets: [
      'Spend by category charts',
      'Vendor distribution insights',
      'Interactive status & vendor filters',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Governance & Audit Readiness',
    bullets: [
      'Traceable document references',
      'Consistent financial math',
      'Controlled access architecture',
    ],
  },
];

export const PlatformModulesSection: React.FC = () => {
  const [activeKey, setActiveKey] = useState<ModuleKey>('catalog');
  const activeModule = MODULES.find((m) => m.key === activeKey) ?? MODULES[0];

  return (
    <section id="platform" className="bg-gradient-to-b from-[#F8F6FF] to-white py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px]">
      <div className="nido-container">
        <div className="mb-7 min-[701px]:mb-11 flex flex-col min-[701px]:flex-row min-[701px]:items-end justify-between gap-5 min-[701px]:gap-11">
          <div>
            <p className="nido-eyebrow text-[#6D28D9] mb-4">THE NIDO PLATFORM</p>
            <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
              Many moving parts.
              <br />
              <span className="nido-serif-accent">One clear picture.</span>
            </h2>
          </div>
          <p className="max-w-full min-[701px]:max-w-[340px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-nido-muted">
            Give every request a place, every stakeholder a view, and every team a clearer next
            step.
          </p>
        </div>

        {/* 4-column interactive module grid */}
        <div className="grid grid-cols-2 min-[1001px]:grid-cols-4 overflow-hidden rounded-card border border-[#DDD8F6] shadow-card">
          {MODULES.map((mod, index) => {
            const isActive = mod.key === activeKey;
            const Icon = mod.icon;
            return (
              <button
                key={mod.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveKey(mod.key)}
                className={`flex flex-col text-left p-4 min-[701px]:px-6 min-[701px]:py-[30px] transition-colors border-[#E3DFF5] ${
                  index < 2 ? 'border-b min-[1001px]:border-b-0' : ''
                } ${
                  index % 2 === 0 ? 'border-r' : 'min-[1001px]:border-r'
                } ${
                  index === MODULES.length - 1 ? 'min-[1001px]:border-r-0' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-br from-[#F2EEFF] via-[#EEF0FF] to-[#EAF3FF] border-t-2 border-t-[#6D28D9]'
                    : 'bg-white hover:bg-[#FAF8FF]'
                }`}
              >
                <span
                  className={`mb-5 min-[1001px]:mb-[34px] inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                    isActive
                      ? 'bg-gradient-to-br from-[#5B21B6] to-nido-blue text-white shadow-sm'
                      : 'bg-[#F2EEFF] text-[#5B21B6]'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5 min-[701px]:h-6 min-[701px]:w-6" />
                </span>
                <h3 className="font-display text-[15px] min-[701px]:text-[17px] font-bold leading-[1.4] tracking-[-0.5px] text-nido-ink min-h-[42px] min-[701px]:min-h-0">
                  {mod.title}
                </h3>
                <p className="mt-2.5 mb-4 text-[12px] min-[701px]:text-[14px] leading-[1.8] text-nido-muted min-h-[84px] min-[701px]:min-h-[45px] min-[1001px]:min-h-[75px]">
                  {mod.summary}
                </p>
                <span className="mt-auto text-[10px] min-[701px]:text-[12px] font-bold text-[#5B21B6]">
                  {mod.linkLabel} ＋
                </span>
              </button>
            );
          })}
        </div>

        {/* Live detail panel */}
        <div
          className="mt-6 grid grid-cols-1 min-[701px]:grid-cols-2 gap-4 min-[701px]:gap-x-[50px] min-[701px]:gap-y-4 rounded-[18px] border border-[#E3DFF5] bg-gradient-to-br from-[#FAF9FF] to-[#F3F0FF] p-6 min-[701px]:p-8 shadow-sm"
          aria-live="polite"
        >
          <div>
            <span className="block text-[10px] font-bold tracking-[1.5px] text-[#6D28D9] uppercase">
              {activeModule.detailKicker}
            </span>
            <h3 className="mt-2.5 font-display text-[19px] min-[701px]:text-[21px] font-bold text-nido-ink">
              {activeModule.detailTitle}
            </h3>
          </div>
          <div>
            <p className="text-[14px] leading-[1.8] text-nido-muted">
              {activeModule.detailCopy}
            </p>
            <span className="mt-3.5 inline-block rounded-full border border-[#DDD7FA] bg-white px-3.5 py-1 text-[11px] font-semibold text-[#5B21B6] shadow-sm">
              {activeModule.detailTags}
            </span>
          </div>
        </div>

        {/* Platform Capabilities: Operational clarity */}
        <div
          id="capabilities"
          className="mt-16 min-[701px]:mt-20 scroll-mt-[110px] border-t border-[#E6E2F6] pt-14 min-[701px]:pt-16"
        >
          <div className="mb-8 min-[701px]:mb-10 flex flex-col min-[701px]:flex-row min-[701px]:items-end justify-between gap-5 min-[701px]:gap-11">
            <div>
              <p className="nido-eyebrow text-[#6D28D9] mb-3">PLATFORM CAPABILITIES</p>
              <h3 className="font-display text-[30px] min-[701px]:text-[34px] min-[1001px]:text-[40px] font-bold leading-[1.18] tracking-[-1.2px] text-nido-ink">
                Operational clarity.
                <br />
                <span className="nido-serif-accent bg-gradient-to-r from-[#6D28D9] via-[#2B3FE8] to-[#0284C7] bg-clip-text text-transparent">
                  From catalog to reconciliation.
                </span>
              </h3>
            </div>
            <p className="max-w-full min-[701px]:max-w-[380px] text-[14px] min-[701px]:text-[15px] leading-[1.8] text-nido-muted">
              Comprehensive procurement features designed to reduce manual coordination and keep
              purchasing, inventory, and finance synchronized.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[701px]:grid-cols-2 min-[1001px]:grid-cols-3 gap-4 min-[701px]:gap-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="rounded-2xl border border-[#E3DFF5] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7BDF5] hover:shadow-card"
                >
                  <span
                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F2EEFF] to-[#E8EEFF] text-[#5B21B6]"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mb-3 font-display text-[16px] font-bold text-nido-ink">
                    {cap.title}
                  </h4>
                  <ul className="space-y-2 text-[13px] leading-[1.6] text-nido-muted">
                    {cap.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6D28D9]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col min-[701px]:flex-row items-start min-[701px]:items-center justify-between gap-4 rounded-2xl border border-[#DDD7FA] bg-gradient-to-r from-[#FAF9FF] via-[#F2EEFF] to-[#EEF1FF] px-6 py-5 shadow-sm">
            <p className="text-[14px] min-[701px]:text-[15px] font-medium text-nido-ink">
              See how these capabilities fit your purchasing process.
            </p>
            <button
              type="button"
              onClick={() => scrollToAnchor('#contact-demo')}
              className="inline-flex shrink-0 items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 py-3 text-[13px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              Request a platform demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
