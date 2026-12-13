import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToAnchor } from '../utils/anchorNavigation';

const ANCHOR_LINKS = [
  { hash: '#platform', label: 'Platform' },
  { hash: '#intelligence', label: 'Spend intelligence' },
  { hash: '#workflow', label: 'How it works' },
  { hash: '#contact-demo', label: 'Contact' },
] as const;

export const CLIENT_LOGIN_URL = 'https://app.nidotechnologies.in';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetHash: string
  ) => {
    setMobileOpen(false);
    if (pathname === '/' && hash === targetHash) {
      event.preventDefault();
      scrollToAnchor(targetHash);
    }
  };

  return (
    <header className="sticky top-0 z-50 h-[76px] min-[701px]:h-[96px] border-b border-[#E3DFF5] bg-[#FAF9FF]/90 backdrop-blur-[16px] no-print">
      <div className="nido-container relative flex h-full items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="NIDO Technologies Home"
          className="inline-flex shrink-0 items-center gap-[5px] min-[701px]:gap-[7px] font-display text-[30px] min-[701px]:text-[37px] font-extrabold leading-none tracking-[-2px] text-nido-ink transition-opacity hover:opacity-90"
        >
          <img
            src="/assets/nido-logo.png"
            alt="NIDO Technologies Logo"
            className="h-10 w-10 min-[701px]:h-12 min-[701px]:w-12 shrink-0 object-contain"
          />
          <span className="bg-gradient-to-r from-[#2E1065] via-[#2B3FE8] to-[#0284C7] bg-clip-text text-transparent">
            nido
          </span>
        </Link>

        <nav
          className="hidden min-[701px]:flex items-center gap-[18px] lg:gap-[34px] text-[14px] font-semibold text-nido-ink"
          aria-label="Primary Navigation"
        >
          {ANCHOR_LINKS.map((item) => (
            <Link
              key={item.hash}
              to={`/${item.hash}`}
              onClick={(e) => handleAnchorClick(e, item.hash)}
              className="whitespace-nowrap transition-colors hover:text-[#5B21B6]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-[18px] min-[701px]:gap-[25px]">
          <a
            href={CLIENT_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-semibold text-nido-ink transition-colors hover:text-[#5B21B6]"
          >
            Login
          </a>

          <Link
            to="/#workflow"
            onClick={(e) => handleAnchorClick(e, '#workflow')}
            className="hidden min-[701px]:inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 py-[13px] text-[14px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110"
          >
            Explore demo
          </Link>

          <button
            type="button"
            id="menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-[701px]:hidden items-center justify-center rounded-lg p-2 text-nido-ink transition-colors hover:text-nido-blue"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="min-[701px]:hidden absolute left-0 right-0 top-[76px] max-h-[calc(100vh-76px)] overflow-y-auto border-b border-nido-line bg-white px-[6%] py-6 shadow-[0_15px_20px_rgba(23,38,73,0.08)]"
        >
          <nav className="flex flex-col gap-5 text-[15px] font-semibold text-nido-ink" aria-label="Mobile Navigation">
            {ANCHOR_LINKS.map((item) => (
              <Link
                key={item.hash}
                to={`/${item.hash}`}
                onClick={(e) => handleAnchorClick(e, item.hash)}
                className="py-1 transition-colors hover:text-nido-blue"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3 border-t border-nido-line pt-5">
            <Link
              to="/#workflow"
              onClick={(e) => handleAnchorClick(e, '#workflow')}
              className="inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-5 py-3.5 text-[14px] font-semibold text-white shadow-cta transition hover:brightness-110"
            >
              Explore demo
            </Link>
            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-[9px] border border-nido-line bg-white px-5 py-3 text-[14px] font-semibold text-nido-ink transition hover:border-nido-blue hover:text-nido-blue"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
