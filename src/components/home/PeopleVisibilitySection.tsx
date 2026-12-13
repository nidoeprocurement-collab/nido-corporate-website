import React, { useRef, useState } from 'react';
import { BarChart3, Layers, Package, ShieldCheck, ShoppingBag, Users } from 'lucide-react';
import { scrollToAnchor } from '../../utils/anchorNavigation';

type RoleKey = 'client' | 'team' | 'vendor';

interface RoleCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  copy: string;
}

interface RoleConfig {
  key: RoleKey;
  tabLabel: string;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  copy: string;
  items: RoleCard[];
}

const ROLES: RoleConfig[] = [
  {
    key: 'client',
    tabLabel: 'For clients',
    kicker: 'YOUR BUSINESS, AT A GLANCE',
    titleLine1: 'A simpler way to get',
    titleLine2: 'what your team needs.',
    copy: 'Browse your catalog, configure products, follow requests and manage your organisation’s inventory from a focused client workspace.',
    items: [
      {
        icon: Layers,
        title: 'Your catalog',
        copy: 'Products and configurations relevant to your organisation.',
      },
      {
        icon: ShoppingBag,
        title: 'Your orders',
        copy: 'A clear place to follow requests and order progress.',
      },
      {
        icon: Package,
        title: 'Your inventory',
        copy: 'Available, assigned, reserved and repair views.',
      },
    ],
  },
  {
    key: 'team',
    tabLabel: 'For internal teams',
    kicker: 'THE CONTEXT TO KEEP THINGS MOVING',
    titleLine1: 'A clearer view of',
    titleLine2: 'the work ahead.',
    copy: 'Review incoming orders, coordinate vendor POs and organise services and support across clients, departments and analyst roles.',
    items: [
      {
        icon: ShoppingBag,
        title: 'Order coordination',
        copy: 'Connect client demand with vendor purchase orders.',
      },
      {
        icon: Users,
        title: 'People & assignment',
        copy: 'Route work by role, department and client.',
      },
      {
        icon: BarChart3,
        title: 'Operational reporting',
        copy: 'Explore module-level activity and export requirements.',
      },
    ],
  },
  {
    key: 'vendor',
    tabLabel: 'For vendors',
    kicker: 'A FOCUSED VENDOR EXPERIENCE',
    titleLine1: 'Stay close to',
    titleLine2: 'every commitment.',
    copy: 'Keep vendor catalogs and purchase order updates in context, with a workspace intended for the vendor’s own products and business activity.',
    items: [
      {
        icon: Layers,
        title: 'Vendor catalog',
        copy: 'Maintain vendor product mappings and pricing.',
      },
      {
        icon: ShoppingBag,
        title: 'Purchase orders',
        copy: 'Follow relevant POs and confirmation updates.',
      },
      {
        icon: ShieldCheck,
        title: 'Business records',
        copy: 'Keep related documents and transaction context together.',
      },
    ],
  },
];

export const PeopleVisibilitySection: React.FC = () => {
  const [activeRole, setActiveRole] = useState<RoleKey>('client');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const roleData = ROLES.find((r) => r.key === activeRole) ?? ROLES[0];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % ROLES.length;
    if (event.key === 'ArrowLeft') nextIndex = (index + ROLES.length - 1) % ROLES.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = ROLES.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveRole(ROLES[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="people" className="bg-[#FAF9FF] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px]">
      <div className="nido-container">
        <div className="mb-7 min-[701px]:mb-11 flex flex-col min-[701px]:flex-row min-[701px]:items-end justify-between gap-5 min-[701px]:gap-11">
          <div>
            <p className="nido-eyebrow text-[#6D28D9] mb-4">CONNECTED, WITH THE RIGHT CONTEXT</p>
            <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
              Different roles.
              <br />
              <span className="nido-serif-accent">Shared momentum.</span>
            </h2>
          </div>
          <p className="max-w-full min-[701px]:max-w-[340px] text-[15px] min-[701px]:text-[16px] leading-[1.8] text-nido-muted">
            Explore the intended workspace for each stakeholder, with visibility scoped to their
            responsibilities.
          </p>
        </div>

        {/* Accessible tablist */}
        <div
          className="mb-6 flex flex-wrap gap-[7px] min-[701px]:gap-[9px]"
          role="tablist"
          aria-label="Stakeholder workspace"
        >
          {ROLES.map((role, index) => {
            const isSelected = role.key === activeRole;
            return (
              <button
                key={role.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${role.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="role-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveRole(role.key)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`rounded-pill border px-[13px] py-[11px] min-[701px]:px-[23px] min-[701px]:py-[13px] text-[11px] min-[701px]:text-[13px] font-semibold transition-all ${
                  isSelected
                    ? 'border-transparent bg-gradient-to-r from-[#5B21B6] to-nido-blue text-white shadow-cta'
                    : 'border-[#DDD7FA] bg-white text-nido-muted hover:border-[#6D28D9] hover:text-nido-ink'
                }`}
              >
                {role.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Role panel */}
        <div
          id="role-panel"
          role="tabpanel"
          aria-labelledby={`tab-${roleData.key}`}
          className="grid grid-cols-1 min-[701px]:grid-cols-2 gap-[30px] min-[1001px]:gap-[70px] rounded-[20px] border border-[#DDD7FA] bg-gradient-to-br from-[#F2EEFF] via-[#EEF0FF] to-[#E8F4FF] p-7 min-[701px]:p-[35px] min-[1001px]:p-[55px] shadow-card"
        >
          <div>
            <span className="nido-eyebrow text-[#6D28D9] block">{roleData.kicker}</span>
            <h3 className="my-[18px] font-display text-[28px] min-[701px]:text-[32px] font-bold leading-[1.3] tracking-[-1px] text-nido-ink">
              {roleData.titleLine1}
              <br />
              {roleData.titleLine2}
            </h3>
            <p className="max-w-[400px] text-[14px] min-[701px]:text-[15px] leading-[1.8] text-nido-muted">
              {roleData.copy}
            </p>
            <a
              href="#workflow"
              onClick={(e) => {
                e.preventDefault();
                scrollToAnchor('#workflow');
              }}
              className="mt-5 inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-6 py-4 text-[13px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110"
            >
              Try the guided demo
            </a>
          </div>

          <div className="flex flex-col justify-center gap-3">
            {roleData.items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-[15px] rounded-[12px] border border-white/90 bg-white/95 p-[15px] min-[701px]:p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#F2EEFF] to-[#E8EEFF] text-[#5B21B6]"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="mb-1 font-display text-[13px] min-[701px]:text-[14px] font-bold text-nido-ink">
                      {item.title}
                    </h4>
                    <p className="text-[11px] min-[701px]:text-[12px] text-nido-muted">
                      {item.copy}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
