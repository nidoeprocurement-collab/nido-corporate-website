import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { InteractiveDemoPage } from '../pages/InteractiveDemoPage';
import { RequestDemoPage } from '../pages/RequestDemoPage';
import pkg from '../../package.json';

describe('Corporate Website & Isolation Checks', () => {
  it('links Login in Navbar and Footer directly to https://app.nidotechnologies.in', () => {
    render(
      <MemoryRouter>
        <Navbar />
        <Footer />
      </MemoryRouter>
    );
    const loginLinks = screen.getAllByRole('link', { name: /^Login$/i });
    expect(loginLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of loginLinks) {
      expect(link).toHaveAttribute('href', 'https://app.nidotechnologies.in');
    }

    const logos = screen.getAllByAltText(/NIDO Technologies Logo/i);
    expect(logos.length).toBeGreaterThanOrEqual(2);
    for (const logo of logos) {
      expect(logo).toHaveAttribute('src', '/assets/nido-logo.png');
    }
    expect(
      screen.getAllByText(/Corporate Essentials & Integrated Services/i).length
    ).toBeGreaterThanOrEqual(1);
  });

  it('renders HomePage editorial sections and primary headline', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('heading', {
        name: /Everything your business runs on\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('A SINGLE WORKSPACE FOR')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Many moving parts\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Give every purchase/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Different roles\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Clarity is a/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Good questions\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /A more connected/i })).toBeInTheDocument();
  });

  it('validates Request a Demo form and displays simulated confirmation', () => {
    render(
      <MemoryRouter>
        <RequestDemoPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Submit Demo Request/i }));
    expect(screen.getByText(/Full name is required\./i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Aarav Sharma' },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: 'aarav@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Company Name/i), {
      target: { value: 'Northstar Logistics' },
    });
    fireEvent.change(screen.getByLabelText(/Role \/ Title/i), {
      target: { value: 'Procurement Lead' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Submit Demo Request/i }));
    expect(screen.getByText(/Demo Request Received/i)).toBeInTheDocument();
  });

  it('contains zero Supabase dependencies', () => {
    const allDeps = {
      ...(pkg.dependencies ?? {}),
      ...(pkg.devDependencies ?? {}),
    };
    expect(Object.keys(allDeps).some((k) => k.includes('supabase'))).toBe(false);
  });
});

describe('Stage 2 Navigation, Footer & Anchor Routing', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders desktop primary anchor links and Explore demo CTA', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const desktopNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    expect(within(desktopNav).getByRole('link', { name: 'Platform' })).toHaveAttribute(
      'href',
      '/#platform'
    );
    expect(within(desktopNav).getByRole('link', { name: 'Spend intelligence' })).toHaveAttribute(
      'href',
      '/#intelligence'
    );
    expect(within(desktopNav).getByRole('link', { name: 'How it works' })).toHaveAttribute(
      'href',
      '/#workflow'
    );
    expect(within(desktopNav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/#contact-demo'
    );

    expect(screen.getByRole('link', { name: 'Explore demo' })).toHaveAttribute(
      'href',
      '/#workflow'
    );
  });

  it('toggles mobile navigation menu and closes after link click or Escape', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const toggle = screen.getByRole('button', { name: /Open navigation/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = screen.getByRole('navigation', { name: /Mobile Navigation/i });
    expect(mobileNav).toBeInTheDocument();

    fireEvent.click(within(mobileNav).getByRole('link', { name: 'Platform' }));
    expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Open navigation/i }));
    expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();
  });

  it('handles cross-route anchor navigation from /about to /#workflow', async () => {
    const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    render(
      <MemoryRouter initialEntries={['/about']}>
        <Layout>
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <section id="platform">Platform Section</section>
                  <section id="workflow">Workflow Section</section>
                </div>
              }
            />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Layout>
      </MemoryRouter>
    );

    scrollSpy.mockClear();
    const desktopNav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    fireEvent.click(within(desktopNav).getByRole('link', { name: 'How it works' }));

    expect(await screen.findByText('Workflow Section')).toBeInTheDocument();
    await waitFor(() => {
      expect(scrollSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          top: expect.any(Number),
        })
      );
    });
  });

  it('renders Footer with legal links, Demo link, Platform link, and current year', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const footerNav = screen.getByRole('navigation', { name: /Footer Navigation/i });
    expect(within(footerNav).getByRole('link', { name: 'Platform' })).toHaveAttribute(
      'href',
      '/#platform'
    );
    expect(within(footerNav).getByRole('link', { name: 'Demo' })).toHaveAttribute('href', '/demo');
    expect(within(footerNav).getByRole('link', { name: 'Login' })).toHaveAttribute(
      'href',
      'https://app.nidotechnologies.in'
    );
    expect(within(footerNav).getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy'
    );
    expect(within(footerNav).getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute(
      'href',
      '/terms'
    );

    const year = String(new Date().getFullYear());
    expect(screen.getByText(new RegExp(`©\\s*${year}\\s*NIDO Technologies`, 'i'))).toBeInTheDocument();
  });

  it('preserves the /demo route and renders InteractiveDemoPage', () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    render(
      <MemoryRouter initialEntries={['/demo']}>
        <Layout>
          <Routes>
            <Route path="/demo" element={<InteractiveDemoPage />} />
          </Routes>
        </Layout>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Interactive Platform Demo — Fictional Sample Data Only/i)
    ).toBeInTheDocument();
  });
});

describe('Stage 3 HomePage Interactive Sections', () => {
  it('switches Platform modules and updates detail panel with aria-pressed state', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const catalogBtn = screen.getByRole('button', { name: /Catalog & procurement/i });
    const ordersBtn = screen.getByRole('button', { name: /Orders & vendors/i });

    expect(catalogBtn).toHaveAttribute('aria-pressed', 'true');
    expect(ordersBtn).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByRole('heading', { name: /The right essentials\. The right configuration\./i })
    ).toBeInTheDocument();

    fireEvent.click(ordersBtn);

    expect(catalogBtn).toHaveAttribute('aria-pressed', 'false');
    expect(ordersBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { name: /Keep client requests and vendor commitments connected\./i })
    ).toBeInTheDocument();
  });

  it('supports People & Visibility tab switching and keyboard navigation', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const clientTab = screen.getByRole('tab', { name: 'For clients' });
    const teamTab = screen.getByRole('tab', { name: 'For internal teams' });
    const vendorTab = screen.getByRole('tab', { name: 'For vendors' });

    expect(clientTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Browse your catalog, configure products/i)).toBeInTheDocument();

    fireEvent.keyDown(clientTab, { key: 'ArrowRight' });
    expect(teamTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Review incoming orders, coordinate vendor POs/i)).toBeInTheDocument();

    fireEvent.keyDown(teamTab, { key: 'End' });
    expect(vendorTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Keep vendor catalogs and purchase order updates/i)).toBeInTheDocument();

    fireEvent.keyDown(vendorTab, { key: 'Home' });
    expect(clientTab).toHaveAttribute('aria-selected', 'true');
  });

  it('renders native accessible FAQ accordions and Closing CTA links', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const summary = screen.getByText('What is Nido designed for?');
    const details = summary.closest('details');
    expect(details).not.toBeNull();
    expect(details).not.toHaveAttribute('open');

    fireEvent.click(summary);
    expect(details).toHaveAttribute('open');

    expect(screen.getByRole('link', { name: /Experience Nido/i })).toHaveAttribute('href', '/demo');
    expect(screen.getByRole('link', { name: /Request a personal demo/i })).toHaveAttribute(
      'href',
      '/request-demo'
    );
  });
});

