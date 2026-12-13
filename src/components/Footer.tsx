import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CLIENT_LOGIN_URL } from './Navbar';
import { scrollToAnchor } from '../utils/anchorNavigation';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { pathname, hash } = useLocation();

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetHash: string
  ) => {
    if (pathname === '/' && hash === targetHash) {
      event.preventDefault();
      scrollToAnchor(targetHash);
    }
  };

  return (
    <footer className="border-t border-nido-line bg-white text-nido-ink no-print">
      <div className="nido-container py-9">
        <div className="flex flex-wrap items-center gap-x-[30px] gap-y-5">
          <Link
            to="/"
            aria-label="NIDO Technologies Home"
            className="inline-flex items-center gap-[6px] font-display text-[28px] font-extrabold leading-none tracking-[-2px] text-nido-ink transition-colors hover:text-nido-blue"
          >
            <img
              src="/assets/nido-logo.png"
              alt="NIDO Technologies Logo"
              className="h-[38px] w-[38px] shrink-0 object-contain"
            />
            <span>nido</span>
          </Link>

          <p className="text-[12px] text-nido-muted">
            Corporate Essentials &amp; Integrated Services.
          </p>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-[25px] gap-y-2 text-[12px] font-semibold text-nido-ink min-[701px]:ml-auto max-[700px]:w-full"
          >
            <Link
              to="/#platform"
              onClick={(e) => handleAnchorClick(e, '#platform')}
              className="transition-colors hover:text-nido-blue"
            >
              Platform
            </Link>
            <Link
              to="/#workflow"
              onClick={(e) => handleAnchorClick(e, '#workflow')}
              className="transition-colors hover:text-nido-blue"
            >
              Demo
            </Link>
            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-nido-blue"
            >
              Login
            </a>
            <Link to="/privacy" className="transition-colors hover:text-nido-blue">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-nido-blue">
              Terms &amp; Conditions
            </Link>
          </nav>

          <small className="w-full border-t border-nido-line/70 pt-5 text-[11px] text-nido-muted">
            © {currentYear} NIDO Technologies. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
};
