import React from 'react';

interface NidoLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export const NidoLogo: React.FC<NidoLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-navy-900';
  const subColor = variant === 'light' ? 'text-slate-300' : 'text-ink-secondary';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={variant === 'light' ? '#246BCE' : '#101D36'}
        />
        <path
          d="M11 28V12L20 22L29 12V28"
          stroke="#FFFFFF"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="20"
          cy="26.5"
          r="2.5"
          fill={variant === 'light' ? '#EAF2FC' : '#246BCE'}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-tight ${titleColor}`}>
          NIDO <span className="font-semibold">Technologies</span>
        </span>
        {showTagline && (
          <span className={`mt-1 text-[11px] font-medium tracking-wide ${subColor}`}>
            Intelligent Procurement. Complete Business Control.
          </span>
        )}
      </div>
    </div>
  );
};

