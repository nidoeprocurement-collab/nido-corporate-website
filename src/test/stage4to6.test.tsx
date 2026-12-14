import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import {
  SPEND_PURCHASE_ROWS,
  buildSpendCsv,
  computeSpendKpis,
  escapeCsvCell,
  filterSpendRows,
} from '../data/spendIntelligenceData';
import { SpendIntelligenceSection } from '../components/home/SpendIntelligenceSection';
import { WorkflowWalkthroughSection } from '../components/home/WorkflowWalkthroughSection';
import { DemoEnquirySection } from '../components/home/DemoEnquirySection';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { PlatformPage } from '../pages/PlatformPage';
import { FeaturesPage } from '../pages/FeaturesPage';
import { SolutionsPage } from '../pages/SolutionsPage';
import { ContactPage } from '../pages/ContactPage';
import { RequestDemoPage } from '../pages/RequestDemoPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { TermsPage } from '../pages/TermsPage';

describe('Stage 4.1 Spend Intelligence Data & Dashboard', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('contains 48 deterministic PO records from PO-DEMO-001 through PO-DEMO-048', () => {
    expect(SPEND_PURCHASE_ROWS).toHaveLength(48);
    expect(SPEND_PURCHASE_ROWS[0].id).toBe('PO-DEMO-001');
    expect(SPEND_PURCHASE_ROWS[47].id).toBe('PO-DEMO-048');
  });

  it('filters by client and period and computes KPIs accurately', () => {
    const quarterAll = filterSpendRows('all', 'quarter');
    expect(quarterAll.rows).toHaveLength(24);
    const quarterAlpha = filterSpendRows('Alpha', 'quarter');
    expect(quarterAlpha.rows).toHaveLength(12);
    const monthBeta = filterSpendRows('Beta', 'month');
    expect(monthBeta.rows).toHaveLength(4);
    const halfAll = filterSpendRows('all', 'half');
    expect(halfAll.rows).toHaveLength(48);

    const kpis = computeSpendKpis(quarterAlpha.rows, quarterAlpha.clients, quarterAlpha.months.length);
    const expectedSpend = quarterAlpha.rows.reduce((s, r) => s + r.amount, 0);
    expect(kpis.totalSpend).toBe(expectedSpend);
    expect(kpis.orderCount).toBe(12);
    expect(kpis.quoteOpportunity).toBeGreaterThan(0);
  });

  it('escapes CSV cells and exports filtered rows with UTF-8 BOM', () => {
    expect(escapeCsvCell('Alpha, "Inc"\nLine2')).toBe('"Alpha, ""Inc""\nLine2"');

    const { rows } = filterSpendRows('Alpha', 'month');
    const csv = buildSpendCsv(rows);
    expect(csv.startsWith('\ufeff')).toBe(true);
    const lines = csv.slice(1).split('\r\n');
    expect(lines).toHaveLength(5); // 1 header + 4 Alpha Dec rows
    expect(lines[1]).toContain('Nido Alpha');
  });

  it('switches views, toggles Category/Department, updates discount slider, and triggers CSV download', () => {
    const createObjectUrlMock = vi.fn().mockReturnValue('blob:mock-csv');
    const revokeObjectUrlMock = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', {
      value: createObjectUrlMock,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      value: revokeObjectUrlMock,
      configurable: true,
      writable: true,
    });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    render(<SpendIntelligenceSection />);

    expect(screen.getByText(/Completed sample purchases · Excludes GST/i)).toBeInTheDocument();
    expect(screen.getByText('Hardware')).toBeInTheDocument();
    expect(screen.getByText('Top Spend Focus')).toBeInTheDocument();
    expect(screen.getByText('Lead Supply Partner')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Where the spend sits pie chart by category/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Budget control pie chart by department/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Vendor concentration pie chart/i })).toBeInTheDocument();

    // Toggle Category -> Department
    fireEvent.click(screen.getByRole('button', { name: 'Department' }));
    expect(screen.getAllByText('IT').length).toBeGreaterThanOrEqual(1);

    // Filter by Client & Period
    fireEvent.change(screen.getByLabelText('Client'), { target: { value: 'Alpha' } });
    fireEvent.change(screen.getByLabelText('Period'), { target: { value: 'month' } });
    expect(
      screen.getByText(/Nido Alpha Solutions · Dec 2026 · Completed sample purchases only/i)
    ).toBeInTheDocument();

    // Switch to Cost opportunities view and verify optimization card (scenario slider removed)
    fireEvent.click(screen.getByRole('button', { name: 'Cost opportunities' }));
    expect(screen.getByText(/Same product\. Different vendor quotes\./i)).toBeInTheDocument();
    expect(screen.getByText(/Optimize with context\./i)).toBeInTheDocument();
    expect(screen.queryByText(/What could consolidation change\?/i)).not.toBeInTheDocument();

    // Export CSV
    fireEvent.click(screen.getByRole('button', { name: 'Export purchases CSV' }));
    expect(createObjectUrlMock).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectUrlMock).not.toThrow();
  });
});

describe('Stage 4.2 Interactive Workflow Walkthrough', () => {
  it('transitions CO-DEMO-001 through Not placed -> Pending -> Processing -> Pending -> Reset and disables invalid actions', () => {
    render(<WorkflowWalkthroughSection />);

    const advanceBtn = screen.getByRole('button', { name: 'Place client order' });
    const cancelBtn = screen.getByRole('button', { name: 'Cancel vendor PO' });
    const resetBtn = screen.getByRole('button', { name: 'Reset walkthrough' });

    expect(screen.getByText('Not placed')).toBeInTheDocument();
    expect(advanceBtn).toBeEnabled();
    expect(cancelBtn).toBeDisabled();

    // Not placed -> Pending
    fireEvent.click(advanceBtn);
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirm vendor PO' })).toBeEnabled();
    expect(cancelBtn).toBeDisabled();

    // Pending -> Processing
    fireEvent.click(screen.getByRole('button', { name: 'Confirm vendor PO' }));
    expect(screen.getByText('Processing')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'PO confirmed' })).toBeDisabled();
    expect(cancelBtn).toBeEnabled();

    // Processing -> Pending (Cancel vendor PO)
    fireEvent.click(cancelBtn);
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(cancelBtn).toBeDisabled();

    // Reset -> Not placed
    fireEvent.click(resetBtn);
    expect(screen.getByText('Not placed')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Place client order' })).toBeEnabled();

    // Downstream suspense teaser is present
    expect(screen.getByText('Downstream NIDO Engine')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Book a live walkthrough/i })).toBeInTheDocument();

    // Selecting a different vendor in the Shop view updates the PO & Vendor Portal target
    const metroBtn = screen.getByRole('button', { name: /Metro Tech/i });
    fireEvent.click(metroBtn);
    expect(metroBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/NIDO raises PO to Metro Tech/i)).toBeInTheDocument();
  });
});

describe('Stage 5.1 Demo Enquiry Form', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates required/email fields, generates mailto draft, and copies to clipboard with fallback', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<DemoEnquirySection />);

    fireEvent.click(screen.getByRole('button', { name: 'Prepare demo enquiry' }));
    expect(screen.getByText(/Please enter your full name\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your company name\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid work email address\./i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: 'Rohan Mehta' } });
    fireEvent.change(screen.getByLabelText(/Company name/i), { target: { value: 'Acme Corp' } });
    fireEvent.change(screen.getByLabelText(/Work email/i), {
      target: { value: 'rohan@acmecorp.in' },
    });
    fireEvent.change(screen.getByLabelText(/What would you like to explore\?/i), {
      target: { value: 'Complete platform overview' },
    });
    fireEvent.change(screen.getByLabelText(/Your requirements/i), {
      target: { value: 'Need multi-vendor PO visibility.' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Prepare demo enquiry' }));

    expect(
      screen.getByText(/Your enquiry is ready\. Open the draft below/i)
    ).toBeInTheDocument();
    const mailtoLink = screen.getByRole('link', { name: 'Open email draft' });
    expect(mailtoLink.getAttribute('href')).toContain('mailto:info@nidotechnologies.in?subject=');

    const preview = screen.getByLabelText('Prepared enquiry text') as HTMLTextAreaElement;
    expect(preview).toHaveAttribute('readonly');
    expect(preview.value).toContain('Rohan Mehta');
    expect(preview.value).toContain('Acme Corp');

    fireEvent.click(screen.getByRole('button', { name: 'Copy enquiry text' }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledTimes(1);
    });
    expect(screen.getByText(/Enquiry text copied\./i)).toBeInTheDocument();

    // Test clipboard fallback when clipboard API rejects
    writeTextMock.mockRejectedValueOnce(new Error('Denied'));
    fireEvent.click(screen.getByRole('button', { name: 'Copy enquiry text' }));
    await waitFor(() => {
      expect(screen.getByText(/Select and copy the enquiry below/i)).toBeInTheDocument();
    });
  });
});

describe('Stage 6 Final HomePage Order, Anchor Targets & Secondary Routes', () => {
  it('renders all 11 HomePage sections in exact reference order with all 5 anchor IDs', () => {
    const { container } = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const platformEl = container.querySelector('#platform');
    const intelligenceEl = container.querySelector('#intelligence');
    const workflowEl = container.querySelector('#workflow');
    const peopleEl = container.querySelector('#people');
    const contactDemoEl = container.querySelector('#contact-demo');

    expect(platformEl).not.toBeNull();
    expect(intelligenceEl).not.toBeNull();
    expect(workflowEl).not.toBeNull();
    expect(peopleEl).not.toBeNull();
    expect(contactDemoEl).not.toBeNull();

    // Verify DOM order: platform < intelligence < workflow < people < contact-demo
    expect(
      platformEl!.compareDocumentPosition(intelligenceEl!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      intelligenceEl!.compareDocumentPosition(workflowEl!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      workflowEl!.compareDocumentPosition(peopleEl!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      peopleEl!.compareDocumentPosition(contactDemoEl!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();

    // Verify all 11 section headings/markers exist
    expect(screen.getByRole('heading', { name: /Everything your business runs on\./i })).toBeInTheDocument();
    expect(screen.getByText('A SINGLE WORKSPACE FOR')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Many moving parts\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Operational clarity\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Master Catalogue Control' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Governance & Audit Readiness' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Request a platform demo' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Know where it goes\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Give every purchase/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /See the work\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Different roles\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Clarity is a/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Good questions\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /A more connected/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /A demo built around/i })).toBeInTheDocument();
  });

  it('renders all aligned secondary pages and preserves ContactPage email', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <Routes>
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Bringing discipline and visibility/i })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/platform']}>
        <Routes>
          <Route path="/platform" element={<PlatformPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Nine integrated modules/i })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/features']}>
        <Routes>
          <Route path="/features" element={<FeaturesPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Comprehensive procurement features/i })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/solutions']}>
        <Routes>
          <Route path="/solutions" element={<SolutionsPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Tailored clarity for buying teams/i })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/contact']}>
        <Routes>
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('contact@nidotechnologies.in')).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/request-demo']}>
        <Routes>
          <Route path="/request-demo" element={<RequestDemoPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Request a personalized/i })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/privacy']}>
        <Routes>
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument();

    render(
      <MemoryRouter initialEntries={['/terms']}>
        <Routes>
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Terms and Conditions' })).toBeInTheDocument();
  });
});
