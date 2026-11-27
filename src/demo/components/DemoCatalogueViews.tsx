import React, { useState } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import {
  DEMO_CATALOGUE,
  DEMO_CLIENTS,
  DEMO_OFFERS,
  DEMO_VENDORS,
} from '../data/sampleData';
import { formatINR } from '../calculations/demoMath';
import { useDemo } from '../context/DemoContext';
import type { DemoTab } from '../types/demo';

export const DemoCatalogueView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'IT Hardware', 'Networking', 'Office Furniture', 'Power & Security'];
  const filtered = DEMO_CATALOGUE.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.sku.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.specSummary.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by SKU or item name..."
            className="w-full rounded-xl border border-surface-border py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-500"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-surface-border bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-surface-border bg-surface-bg text-xs uppercase text-ink-secondary">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Item Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">GST</th>
                <th className="px-4 py-3">Specifications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-surface-bg/60">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-brand-500">
                    {item.sku}
                  </td>
                  <td className="px-4 py-3 font-semibold text-navy-900">{item.name}</td>
                  <td className="px-4 py-3 text-ink-secondary">{item.category}</td>
                  <td className="px-4 py-3 text-ink-secondary">{item.taxRate}%</td>
                  <td className="px-4 py-3 text-xs text-ink-secondary">{item.specSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const DemoVendorsView: React.FC = () => {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {DEMO_VENDORS.map((vendor) => {
        const offerCount = DEMO_OFFERS.filter((o) => o.vendorId === vendor.id).length;
        return (
          <div
            key={vendor.id}
            className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-navy-900">{vendor.name}</h3>
                <p className="text-xs text-ink-secondary">
                  {vendor.city} • {vendor.specialty}
                </p>
              </div>
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-500">
                {vendor.rating}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-surface-border pt-3 text-xs text-ink-secondary">
              <span>Terms: {vendor.paymentTerms}</span>
              <span>{offerCount} active SKU offers</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const DemoClientsView: React.FC = () => {
  const { state } = useDemo();
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {DEMO_CLIENTS.map((client) => {
        const orderCount = state.orders.filter((o) => o.clientId === client.id).length;
        return (
          <div
            key={client.id}
            className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
          >
            <span className="rounded bg-surface-bg px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-secondary">
              {client.costCenter}
            </span>
            <h3 className="mt-3 font-display text-base font-bold text-navy-900">{client.name}</h3>
            <p className="mt-1 text-xs text-ink-secondary">
              {client.industry} • {client.city}
            </p>
            <p className="mt-4 border-t border-surface-border pt-3 text-xs font-semibold text-brand-500">
              {orderCount} demo order(s) recorded
            </p>
          </div>
        );
      })}
    </div>
  );
};

export const DemoShopView: React.FC<{ onNavigate: (tab: DemoTab) => void }> = ({ onNavigate }) => {
  const { addToCart } = useDemo();
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const [category, setCategory] = useState('All');

  const categories = ['All', 'IT Hardware', 'Networking', 'Office Furniture', 'Power & Security'];
  const items = DEMO_CATALOGUE.filter((i) => category === 'All' || i.category === category);

  const handleAdd = (itemId: string, vendorId: string, offerId: string) => {
    addToCart(itemId, vendorId, 1);
    setRecentlyAdded(offerId);
    setTimeout(() => setRecentlyAdded((curr) => (curr === offerId ? null : curr)), 1200);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-brand-500 text-white'
                  : 'bg-surface-bg text-ink-secondary hover:text-navy-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          className="rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
        >
          Go to Cart →
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const offers = DEMO_OFFERS.filter((o) => o.itemId === item.id);
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-surface-border bg-white p-5 shadow-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-500">{item.sku}</span>
                  <h3 className="font-display text-lg font-bold text-navy-900">{item.name}</h3>
                  <p className="text-xs text-ink-secondary">{item.specSummary}</p>
                </div>
                <span className="rounded-full bg-surface-bg px-2.5 py-1 text-xs font-medium text-ink-secondary">
                  {item.category} • {item.taxRate}% GST
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {offers.map((offer) => {
                  const vendor = DEMO_VENDORS.find((v) => v.id === offer.vendorId)!;
                  const isAdded = recentlyAdded === offer.id;
                  return (
                    <div
                      key={offer.id}
                      className="flex flex-col justify-between rounded-xl border border-surface-border bg-surface-bg p-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-navy-900">{vendor.name}</p>
                        <p className="mt-1 text-lg font-extrabold text-brand-500">
                          {formatINR(offer.unitPrice)}
                        </p>
                        <div className="mt-2 space-y-0.5 text-xs text-ink-secondary">
                          <p>MOQ: {offer.moq} unit(s)</p>
                          <p>Lead Time: {offer.leadTimeDays} days</p>
                          <p>Vendor Stock: {offer.stockAvailable} available</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAdd(item.id, vendor.id, offer.id)}
                        className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          isAdded
                            ? 'bg-success-600 text-white'
                            : 'bg-white text-navy-900 border border-surface-border hover:border-brand-500 hover:text-brand-500'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

