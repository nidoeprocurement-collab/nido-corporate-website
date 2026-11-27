import React from 'react';

interface NidoLogoProps {
  variant?: 'dark' | 'light';
  layout?: 'horizontal' | 'stacked';
  showTagline?: boolean;
  className?: string;
}

export const NidoLogo: React.FC<NidoLogoProps> = ({
  variant = 'dark',
  layout = 'horizontal',
  showTagline = true,
  className = '',
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-navy-900';
  const subColor = variant === 'light' ? 'text-slate-300' : 'text-ink-secondary';

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-border bg-white p-2.5 shadow-card">
          <img
            src="/assets/nido-logo.png"
            alt="NIDO Technologies Logo"
            className="h-full w-auto object-contain"
          />
        </div>
        <span className={`mt-3 font-display text-xl font-bold tracking-tight ${titleColor}`}>
          NIDO Technologies
        </span>
        {showTagline && (
          <span className={`mt-1 text-xs font-medium ${subColor}`}>
            Corporate Essentials &amp; Integrated Services
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-surface-border/80 bg-white p-1.5 shadow-sm sm:h-11 sm:w-11">
        <img
          src="/assets/nido-logo.png"
          alt="NIDO Technologies Logo"
          className="h-full w-auto object-contain"
        />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className={`font-display text-base font-bold tracking-tight sm:text-lg ${titleColor}`}
        >
          NIDO <span className="font-semibold">Technologies</span>
        </span>
        {showTagline && (
          <span
            className={`truncate text-[10px] font-medium tracking-wide sm:text-[11px] ${subColor}`}
          >
            Corporate Essentials &amp; Integrated Services
          </span>
        )}
      </div>
    </div>
  );
};
