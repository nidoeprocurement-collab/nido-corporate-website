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
    <footer className="border-t border-white/10 bg-gradient-to-b from-[#0A0F29] to-[#06091B] text-white no-print">
      <div className="nido-container py-10">
        <div className="flex flex-wrap items-center gap-x-[30px] gap-y-5">
          <Link
            to="/"
            aria-label="NIDO Technologies Home"
            className="inline-flex items-center gap-[8px] font-display text-[28px] font-extrabold leading-none tracking-[-2px] text-white transition-opacity hover:opacity-90"
          >
            <img
              src="/assets/nido-logo.png"
              alt="NIDO Technologies Logo"
              className="h-[38px] w-[38px] shrink-0 object-contain"
            />
            <span>nido</span>
          </Link>

          <p className="text-[12px] text-[#B7BFE0]">
            Corporate Essentials &amp; Integrated Services.
          </p>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-[25px] gap-y-2 text-[12px] font-semibold text-[#E2E6F8] min-[701px]:ml-auto max-[700px]:w-full"
          >
            <Link
              to="/#platform"
              onClick={(e) => handleAnchorClick(e, '#platform')}
              className="transition-colors hover:text-nido-lime"
            >
              Platform
            </Link>
            <Link
              to="/#workflow"
              onClick={(e) => handleAnchorClick(e, '#workflow')}
              className="transition-colors hover:text-nido-lime"
            >
              Demo
            </Link>
            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-nido-lime"
            >
              Login
            </a>
            <Link to="/privacy" className="transition-colors hover:text-nido-lime">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-nido-lime">
              Terms &amp; Conditions
            </Link>
          </nav>

          <small className="w-full border-t border-white/10 pt-5 text-[11px] text-[#8E98BE]">
            © {currentYear} NIDO Technologies. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
};
