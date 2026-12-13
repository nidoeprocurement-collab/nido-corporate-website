import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, ShieldCheck, Target } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To equip organizations with structured, transparent procurement software that connects purchasing decisions directly to approvals, inventory, and financial accountability.',
  },
  {
    icon: Compass,
    title: 'Our Vision',
    description:
      'A business landscape where procurement teams and supply partners operate on shared clarity—free from spreadsheet sprawl, approval bottlenecks, and reconciliation guesswork.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance by Design',
    description:
      'Every workflow in NIDO is engineered around clear role boundaries, verifiable approvals, and traceable document states from requisition through payment.',
  },
  {
    icon: Layers,
    title: 'Unified Operational Model',
    description:
      'Rather than stitching together disconnected tools for catalogues, POs, stock, and billing, NIDO unifies them in one cohesive system.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about NIDO Technologies, our mission, vision, and approach to building structured procurement management software."
      />

      <section className="border-b border-[#E3DFF5] bg-gradient-to-b from-white to-[#F7F5FF] py-16 sm:py-20">
        <div className="nido-container">
          <div className="max-w-3xl">
            <p className="nido-eyebrow text-nido-blue">About NIDO Technologies</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-1.5px] text-nido-ink sm:text-5xl">
              Bringing discipline and visibility to{' '}
              <span className="nido-serif-accent">modern procurement</span>
            </h1>
            <p className="mt-5 text-base leading-[1.8] text-nido-muted sm:text-lg">
              NIDO Technologies develops the NIDO Procurement Management Platform—built for
              organizations that need structured catalogues, multi-vendor comparison, policy-driven
              approvals, inventory tracking, and financial control in one place.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container">
          <div className="grid gap-6 md:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-card border border-nido-line bg-white p-8 shadow-card"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-nido-tint-blue text-nido-blue">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-nido-ink">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.8] text-nido-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[20px] bg-gradient-to-br from-[#0A0F29] via-[#1B1D5C] to-[#4C1D95] p-8 text-white shadow-elevated sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold">
                  See our procurement philosophy in action
                </h2>
                <p className="mt-2 text-sm leading-[1.8] text-[#c1cce2]">
                  Explore the interactive demo to walk through how NIDO connects catalogues,
                  vendors, approvals, POs, stock, and finance.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/#workflow"
                  className="inline-flex items-center gap-2 rounded-[9px] bg-nido-lime px-5 py-3 text-sm font-semibold text-nido-ink transition hover:-translate-y-0.5 hover:shadow-cta"
                >
                  Explore Workflow Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-[9px] border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

