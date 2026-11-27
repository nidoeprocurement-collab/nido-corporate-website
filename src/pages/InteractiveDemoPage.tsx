import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  Package,
  Play,
  Receipt,
  RotateCcw,
  ShoppingBag,
  ShoppingCart,
  Store,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { NidoLogo } from '../components/NidoLogo';
import { DemoProvider, useDemo } from '../demo/context/DemoContext';
import type { DemoTab } from '../demo/types/demo';
import { DemoDashboardView } from '../demo/components/DemoDashboardView';
import {
  DemoCatalogueView,
  DemoClientsView,
  DemoShopView,
  DemoVendorsView,
} from '../demo/components/DemoCatalogueViews';
import {
  DemoApprovalsView,
  DemoCartView,
  DemoOrdersView,
  DemoPurchaseOrdersView,
} from '../demo/components/DemoProcurementViews';
import {
  DemoFinanceView,
  DemoInventoryView,
  DemoReportsView,
} from '../demo/components/DemoOperationsViews';

const DEMO_TABS: Array<{ id: DemoTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'catalogue', label: 'Master Catalogue', icon: Layers },
  { id: 'vendors', label: 'Vendors', icon: Users },
  { id: 'clients', label: 'Clients', icon: Building2 },
  { id: 'shop', label: 'Shop', icon: Store },
  { id: 'cart', label: 'Cart', icon: ShoppingCart },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'approvals', label: 'Approvals', icon: ClipboardCheck },
  { id: 'purchase-orders', label: 'Purchase Orders', icon: FileText },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'finance', label: 'Invoices & Finance', icon: Receipt },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const InteractiveDemoWorkspace: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<DemoTab>('dashboard');
  const { state, resetDemo } = useDemo();

  const cartQty = state.cart.reduce((s, c) => s + c.quantity, 0);
  const pendingCount = state.orders.filter((o) => o.status === 'Pending Approval').length;

  if (!entered) {
    return (
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-surface-border bg-white p-8 shadow-elevated sm:p-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-surface-border pb-6">
              <NidoLogo variant="dark" layout="stacked" showTagline />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-500">
                Interactive Platform Demo — Fictional Sample Data Only
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Explore the NIDO Procurement Platform
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Walk through all 12 procurement modules directly in your browser. Compare fictional
              vendor offers, add items to your cart, place a demo order, approve it into a
              Purchase Order, update inventory, and review financial balances.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                'No login or account required',
                '100% fictional sample dataset',
                'Reset anytime to initial state',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-surface-border bg-surface-bg px-3.5 py-2.5 text-xs font-semibold text-navy-900"
                >
                  • {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setEntered(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600"
              >
                <Play className="h-4 w-4 fill-current" />
                Launch Interactive Demo
              </button>
              <Link
                to="/request-demo"
                className="inline-flex items-center rounded-xl border border-surface-border bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 hover:border-brand-500"
              >
                Schedule Guided Walkthrough
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy-900 px-5 py-3.5 text-white no-print">
          <div className="flex flex-wrap items-center gap-4">
            <NidoLogo variant="light" showTagline />
            <div className="hidden border-l border-white/15 pl-4 sm:block">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-400">
                Interactive Sandbox (Fictional Sample Data)
              </p>
              <p className="text-xs text-slate-300">
                Changes persist locally in your browser until you click Reset Demo.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
            <button
              type="button"
              onClick={() => setEntered(false)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Exit Demo
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3 no-print">
            <div className="rounded-2xl border border-surface-border bg-white p-2.5 shadow-card">
              <div className="mb-2 border-b border-surface-border px-2 pb-2.5 pt-1">
                <NidoLogo variant="dark" showTagline />
              </div>
              <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col" aria-label="Demo Modules">
                {DEMO_TABS.map((tab) => {
                  const badge =
                    tab.id === 'cart' && cartQty > 0
                      ? cartQty
                      : tab.id === 'approvals' && pendingCount > 0
                        ? pendingCount
                        : null;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex shrink-0 items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                        activeTab === tab.id
                          ? 'bg-brand-500 text-white'
                          : 'text-ink-primary hover:bg-surface-bg'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                      </span>
                      {badge !== null && (
                        <span
                          className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            activeTab === tab.id
                              ? 'bg-white text-brand-500'
                              : 'bg-brand-50 text-brand-500'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {activeTab === 'dashboard' && <DemoDashboardView onNavigate={setActiveTab} />}
            {activeTab === 'catalogue' && <DemoCatalogueView />}
            {activeTab === 'vendors' && <DemoVendorsView />}
            {activeTab === 'clients' && <DemoClientsView />}
            {activeTab === 'shop' && <DemoShopView onNavigate={setActiveTab} />}
            {activeTab === 'cart' && <DemoCartView onNavigate={setActiveTab} />}
            {activeTab === 'orders' && <DemoOrdersView />}
            {activeTab === 'approvals' && <DemoApprovalsView onNavigate={setActiveTab} />}
            {activeTab === 'purchase-orders' && <DemoPurchaseOrdersView />}
            {activeTab === 'inventory' && <DemoInventoryView />}
            {activeTab === 'finance' && <DemoFinanceView />}
            {activeTab === 'reports' && <DemoReportsView />}
          </div>
        </div>
      </div>
    </section>
  );
};

export const InteractiveDemoPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Interactive Demo"
        description="Test the NIDO Procurement Management Platform interactively with fictional sample data across 12 modules."
      />
      <DemoProvider>
        <InteractiveDemoWorkspace />
      </DemoProvider>
    </>
  );
};

