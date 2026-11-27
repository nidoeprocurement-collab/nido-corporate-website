import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  computeAvailableStock,
  computeCartTotals,
  computeFinanceSummary,
} from '../demo/calculations/demoMath';
import {
  DEMO_CATALOGUE,
  DEMO_OFFERS,
  DEMO_VENDORS,
  createInitialDemoState,
} from '../demo/data/sampleData';
import { InteractiveDemoPage } from '../pages/InteractiveDemoPage';

describe('NIDO Demo Math & Calculations', () => {
  it('computes cart subtotal, 18% GST tax, and total accurately', () => {
    const result = computeCartTotals(
      [{ itemId: 'item-lap', vendorId: 'vnd-apex', quantity: 2 }],
      DEMO_CATALOGUE,
      DEMO_OFFERS,
      DEMO_VENDORS
    );
    expect(result.itemCount).toBe(2);
    expect(result.subtotal).toBe(104800);
    expect(result.taxAmount).toBe(18864);
    expect(result.total).toBe(123664);
  });

  it('computes available stock safely without going negative', () => {
    expect(computeAvailableStock({ physical: 18, reserved: 2 })).toBe(16);
    expect(computeAvailableStock({ physical: 2, reserved: 5 })).toBe(0);
  });

  it('computes finance summary balances accurately', () => {
    const initial = createInitialDemoState();
    const summary = computeFinanceSummary(initial.finance);
    expect(summary.vendorBillsTotal).toBe(58056);
    expect(summary.clientInvoicesTotal).toBe(58056);
    expect(summary.totalOutstanding).toBe(18056);
  });
});

describe('Interactive Demo End-to-End Workflow', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('launches demo, places DEMO-ORD-0001, approves into DEMO-PO-0001, and resets cleanly', () => {
    render(
      <MemoryRouter>
        <InteractiveDemoPage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Interactive Platform Demo — Fictional Sample Data Only/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Launch Interactive Demo/i }));

    const demoNav = screen.getByRole('navigation', { name: /Demo Modules/i });

    // Navigate to Cart and place order (seeded with 2x LAP-001)
    fireEvent.click(within(demoNav).getByRole('button', { name: /^Cart/i }));
    fireEvent.click(screen.getByRole('button', { name: /Place Demo Order/i }));
    expect(screen.getByText(/DEMO-ORD-0001/i)).toBeInTheDocument();

    // Navigate to Approvals and approve into PO
    fireEvent.click(screen.getByRole('button', { name: /Review in Approvals/i }));
    fireEvent.click(screen.getByRole('button', { name: /Approve Demo Request/i }));
    expect(screen.getByText(/Generated DEMO-PO-0001/i)).toBeInTheDocument();

    // Reset Demo clears newly created pending/PO items back to seed
    fireEvent.click(screen.getByRole('button', { name: /Reset Demo/i }));
    fireEvent.click(within(demoNav).getByRole('button', { name: /^Purchase Orders/i }));
    expect(screen.queryByText(/DEMO-PO-0001/i)).not.toBeInTheDocument();
    expect(screen.getByText(/DEMO-PO-0000/i)).toBeInTheDocument();
  });
});

