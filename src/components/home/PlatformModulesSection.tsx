import React, { useState } from 'react';
import { BarChart3, Layers, Package, ShoppingBag } from 'lucide-react';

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
      </div>
    </section>
  );
};
