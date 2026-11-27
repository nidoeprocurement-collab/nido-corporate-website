import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_CATALOGUE,
  DEMO_CLIENTS,
  DEMO_OFFERS,
  DEMO_VENDORS,
  createInitialDemoState,
} from '../data/sampleData';
import { computeCartTotals } from '../calculations/demoMath';
import type {
  DemoOrder,
  DemoPurchaseOrder,
  DemoState,
  FinanceRecord,
  OrderLineItem,
} from '../types/demo';

const STORAGE_KEY = 'nido_corporate_demo_v1';

interface DemoContextValue {
  state: DemoState;
  setSelectedClientId: (clientId: string) => void;
  addToCart: (itemId: string, vendorId: string, quantity?: number) => void;
  updateCartQuantity: (itemId: string, vendorId: string, quantity: number) => void;
  switchCartVendor: (itemId: string, oldVendorId: string, newVendorId: string) => void;
  removeFromCart: (itemId: string, vendorId: string) => void;
  placeDemoOrder: (clientId: string) => DemoOrder | null;
  approveDemoOrder: (orderId: string, note?: string) => DemoPurchaseOrder[];
  rejectDemoOrder: (orderId: string, note?: string) => void;
  receivePurchaseOrder: (poId: string) => void;
  recordStockAdjustment: (
    itemId: string,
    field: 'delivered' | 'rejected' | 'damaged',
    quantity: number
  ) => void;
  recordFinancePayment: (recordId: string, amount: number) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function loadInitialState(): DemoState {
  if (typeof window === 'undefined') return createInitialDemoState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw) as DemoState;
    if (!parsed || !Array.isArray(parsed.orders) || !Array.isArray(parsed.inventory)) {
      return createInitialDemoState();
    }
    return parsed;
  } catch {
    return createInitialDemoState();
  }
}

function padSeq(n: number): string {
  return String(n).padStart(4, '0');
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DemoState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [state]);

  const setSelectedClientId = (clientId: string) => {
    setState((prev) => ({ ...prev, selectedClientId: clientId }));
  };

  const addToCart = (itemId: string, vendorId: string, quantity = 1) => {
    setState((prev) => {
      const existing = prev.cart.find((c) => c.itemId === itemId && c.vendorId === vendorId);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.itemId === itemId && c.vendorId === vendorId
              ? { ...c, quantity: c.quantity + quantity }
              : c
          )
        : [...prev.cart, { itemId, vendorId, quantity }];
      return { ...prev, cart: nextCart };
    });
  };

  const updateCartQuantity = (itemId: string, vendorId: string, quantity: number) => {
    setState((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          cart: prev.cart.filter((c) => !(c.itemId === itemId && c.vendorId === vendorId)),
        };
      }
      return {
        ...prev,
        cart: prev.cart.map((c) =>
          c.itemId === itemId && c.vendorId === vendorId ? { ...c, quantity } : c
        ),
      };
    });
  };

  const switchCartVendor = (itemId: string, oldVendorId: string, newVendorId: string) => {
    if (oldVendorId === newVendorId) return;
    setState((prev) => {
      const current = prev.cart.find((c) => c.itemId === itemId && c.vendorId === oldVendorId);
      if (!current) return prev;
      const targetExists = prev.cart.find(
        (c) => c.itemId === itemId && c.vendorId === newVendorId
      );
      let nextCart = prev.cart.filter(
        (c) => !(c.itemId === itemId && c.vendorId === oldVendorId)
      );
      if (targetExists) {
        nextCart = nextCart.map((c) =>
          c.itemId === itemId && c.vendorId === newVendorId
            ? { ...c, quantity: c.quantity + current.quantity }
            : c
        );
      } else {
        nextCart = [...nextCart, { itemId, vendorId: newVendorId, quantity: current.quantity }];
      }
      return { ...prev, cart: nextCart };
    });
  };

  const removeFromCart = (itemId: string, vendorId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => !(c.itemId === itemId && c.vendorId === vendorId)),
    }));
  };

  const placeDemoOrder = (clientId: string): DemoOrder | null => {
    const client = DEMO_CLIENTS.find((c) => c.id === clientId) ?? DEMO_CLIENTS[0];
    const totals = computeCartTotals(state.cart, DEMO_CATALOGUE, DEMO_OFFERS, DEMO_VENDORS);
    if (totals.lines.length === 0) return null;

    const newOrder: DemoOrder = {
      id: `ord-${state.nextOrderSeq}-${Date.now()}`,
      orderNumber: `DEMO-ORD-${padSeq(state.nextOrderSeq)}`,
      clientId: client.id,
      clientName: client.name,
      status: 'Pending Approval',
      createdAt: todayIso(),
      items: totals.lines,
      subtotal: totals.subtotal,
      taxAmount: totals.taxAmount,
      total: totals.total,
    };

    setState((prev) => {
      const nextInventory = prev.inventory.map((inv) => {
        const orderedQty = totals.lines
          .filter((l) => l.itemId === inv.itemId)
          .reduce((s, l) => s + l.quantity, 0);
        if (orderedQty === 0) return inv;
        return { ...inv, reserved: inv.reserved + orderedQty };
      });

      return {
        ...prev,
        cart: [],
        orders: [newOrder, ...prev.orders],
        inventory: nextInventory,
        nextOrderSeq: prev.nextOrderSeq + 1,
      };
    });

    return newOrder;
  };

  const approveDemoOrder = (orderId: string, note = 'Approved via Demo Workflow'): DemoPurchaseOrder[] => {
    const targetOrder = state.orders.find((o) => o.id === orderId);
    if (!targetOrder || targetOrder.status !== 'Pending Approval') return [];

    // Group order lines by vendor to generate clean Purchase Orders
    const byVendor = new Map<string, OrderLineItem[]>();
    for (const line of targetOrder.items) {
      const existing = byVendor.get(line.vendorId) ?? [];
      existing.push(line);
      byVendor.set(line.vendorId, existing);
    }

    let poSeq = state.nextPoSeq;
    let finSeq = state.nextFinanceSeq;
    const createdPos: DemoPurchaseOrder[] = [];
    const createdFinance: FinanceRecord[] = [];
    const date = todayIso();

    byVendor.forEach((lines, vendorId) => {
      const subtotal = lines.reduce((s, l) => s + l.lineSubtotal, 0);
      const taxAmount = lines.reduce((s, l) => s + l.lineTax, 0);
      const total = subtotal + taxAmount;
      const poNumber = `DEMO-PO-${padSeq(poSeq)}`;
      poSeq += 1;

      const po: DemoPurchaseOrder = {
        id: `po-${poNumber}-${Date.now()}`,
        poNumber,
        orderNumber: targetOrder.orderNumber,
        vendorId,
        vendorName: lines[0].vendorName,
        clientName: targetOrder.clientName,
        status: 'Issued',
        createdAt: date,
        items: lines,
        subtotal,
        taxAmount,
        total,
      };
      createdPos.push(po);

      createdFinance.push({
        id: `fin-${finSeq++}-${Date.now()}`,
        docNumber: `DEMO-BILL-${padSeq(finSeq)}`,
        type: 'Vendor Bill',
        partyName: po.vendorName,
        reference: po.poNumber,
        amount: total,
        paidAmount: 0,
        status: 'Open',
        date,
      });
    });

    createdFinance.push({
      id: `fin-${finSeq++}-${Date.now()}`,
      docNumber: `DEMO-INV-${padSeq(finSeq)}`,
      type: 'Client Invoice',
      partyName: targetOrder.clientName,
      reference: targetOrder.orderNumber,
      amount: targetOrder.total,
      paidAmount: 0,
      status: 'Open',
      date,
    });

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status: 'Approved', decisionNote: note } : o
      ),
      purchaseOrders: [...createdPos, ...prev.purchaseOrders],
      finance: [...createdFinance, ...prev.finance],
      nextPoSeq: poSeq,
      nextFinanceSeq: finSeq,
    }));

    return createdPos;
  };

  const rejectDemoOrder = (orderId: string, note = 'Rejected during Demo review') => {
    const targetOrder = state.orders.find((o) => o.id === orderId);
    if (!targetOrder || targetOrder.status !== 'Pending Approval') return;

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status: 'Rejected', decisionNote: note } : o
      ),
      inventory: prev.inventory.map((inv) => {
        const qty = targetOrder.items
          .filter((l) => l.itemId === inv.itemId)
          .reduce((s, l) => s + l.quantity, 0);
        if (qty === 0) return inv;
        return { ...inv, reserved: Math.max(0, inv.reserved - qty) };
      }),
    }));
  };

  const receivePurchaseOrder = (poId: string) => {
    const targetPo = state.purchaseOrders.find((p) => p.id === poId);
    if (!targetPo || targetPo.status === 'Received') return;

    setState((prev) => ({
      ...prev,
      purchaseOrders: prev.purchaseOrders.map((p) =>
        p.id === poId ? { ...p, status: 'Received' } : p
      ),
      inventory: prev.inventory.map((inv) => {
        const qty = targetPo.items
          .filter((l) => l.itemId === inv.itemId)
          .reduce((s, l) => s + l.quantity, 0);
        if (qty === 0) return inv;
        return {
          ...inv,
          physical: inv.physical + qty,
          received: inv.received + qty,
          reserved: Math.max(0, inv.reserved - qty),
        };
      }),
    }));
  };

  const recordStockAdjustment = (
    itemId: string,
    field: 'delivered' | 'rejected' | 'damaged',
    quantity: number
  ) => {
    if (quantity <= 0) return;
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((inv) => {
        if (inv.itemId !== itemId) return inv;
        const nextPhysical =
          field === 'delivered' || field === 'damaged'
            ? Math.max(0, inv.physical - quantity)
            : inv.physical;
        return {
          ...inv,
          physical: nextPhysical,
          [field]: inv[field] + quantity,
        };
      }),
    }));
  };

  const recordFinancePayment = (recordId: string, amount: number) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      finance: prev.finance.map((rec) => {
        if (rec.id !== recordId) return rec;
        const nextPaid = Math.min(rec.amount, rec.paidAmount + amount);
        const status = nextPaid >= rec.amount ? 'Settled' : nextPaid > 0 ? 'Partial' : 'Open';
        return { ...rec, paidAmount: nextPaid, status };
      }),
    }));
  };

  const resetDemo = () => {
    const fresh = createInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <DemoContext.Provider
      value={{
        state,
        setSelectedClientId,
        addToCart,
        updateCartQuantity,
        switchCartVendor,
        removeFromCart,
        placeDemoOrder,
        approveDemoOrder,
        rejectDemoOrder,
        receivePurchaseOrder,
        recordStockAdjustment,
        recordFinancePayment,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}

