import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HomePage } from '../pages/HomePage';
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
    ).toBeGreaterThanOrEqual(2);
  });

  it('renders HomePage brand headline and tagline', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('heading', {
        name: /Intelligent Procurement\. Complete Business Control\./i,
      })
    ).toBeInTheDocument();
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

