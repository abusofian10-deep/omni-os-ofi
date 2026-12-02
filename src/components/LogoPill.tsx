import { useState } from 'react';

export type LogoType = 'omni' | 'ofi' | 'made-in-oman';

interface LogoPillProps {
  type: LogoType;
  variant?: 'header' | 'footer' | 'card' | 'hero';
  className?: string;
  isDarkBg?: boolean;
}

export function getLogoAssetUrl(type: LogoType, isDarkBg: boolean = true): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;

  switch (type) {
    case 'omni':
      return isDarkBg
        ? `${cleanBase}logos/omni-turnkey-clean.png`
        : `${cleanBase}logos/omni-turnkey-dark.png`;
    case 'ofi':
      return `${cleanBase}logos/ofi-logo.png`;
    case 'made-in-oman':
      return `${cleanBase}logos/made-in-oman-logo.svg`;
  }
}

export const LOGO_METADATA = {
  omni: {
    alt: 'Omni Turnkey — Factory Operating & Automation Systems',
    fallbackLabel: 'OMNI TURNKEY',
    fallbackSub: 'OmniOS Systems',
  },
  ofi: {
    alt: 'Overseas Food Industries (OFI) / شركة عبر البحار للصناعات الغذائية',
    fallbackLabel: 'OFI',
    fallbackSub: 'عبر البحار للصناعات الغذائية',
  },
  'made-in-oman': {
    alt: 'Made in Oman / صُنع في عُمان',
    fallbackLabel: 'صُنع في عُمان',
    fallbackSub: 'MADE IN OMAN',
  },
};

export function LogoPill({
  type,
  variant = 'header',
  className = '',
  isDarkBg = true,
}: LogoPillProps) {
  const [hasError, setHasError] = useState(false);
  const meta = LOGO_METADATA[type];
  const src = getLogoAssetUrl(type, isDarkBg);

  const isEnlarged = type === 'ofi' || type === 'made-in-oman';
  
  // In Dark Mode, OFI and Made in Oman get a sleek minimal white glass container
  const wrapWithWhiteBox = isDarkBg && isEnlarged;

  const imgHeights = {
    header: wrapWithWhiteBox
      ? 'h-7 sm:h-8 max-w-[130px] sm:max-w-[160px]'
      : isEnlarged
      ? 'h-10 sm:h-11 max-w-[150px] sm:max-w-[180px]'
      : 'h-9 sm:h-10 max-w-[150px] sm:max-w-[180px]',
    footer: wrapWithWhiteBox
      ? 'h-7 sm:h-8 max-w-[130px] sm:max-w-[160px]'
      : isEnlarged
      ? 'h-10 sm:h-11 max-w-[150px] sm:max-w-[180px]'
      : 'h-9 sm:h-10 max-w-[150px] sm:max-w-[180px]',
    hero: wrapWithWhiteBox
      ? 'h-8 sm:h-9 max-w-[140px] sm:max-w-[170px]'
      : isEnlarged
      ? 'h-11 sm:h-12 max-w-[160px] sm:max-w-[190px]'
      : 'h-10 sm:h-11 max-w-[160px] sm:max-w-[190px]',
    card: 'h-6 sm:h-7 max-w-[110px]',
  };

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        wrapWithWhiteBox
          ? 'bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg shadow-sm'
          : 'bg-transparent p-0'
      } ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={meta.alt}
          className={`${imgHeights[variant]} w-auto object-contain shrink-0`}
          loading="eager"
          decoding="async"
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold ${
            isDarkBg
              ? 'bg-white/10 text-white border border-white/20'
              : 'bg-slate-100 text-[#00203F] border border-slate-300'
          }`}
        >
          <span>{meta.fallbackLabel}</span>
        </div>
      )}
    </div>
  );
}

/**
 * 3-Logo Partnership Strip:
 * Renders Omni Turnkey | OFI | Made in Oman separated ONLY by clean subtle vertical hairlines.
 * NO '×' symbol.
 * Dark Mode: Omni Turnkey on dark, OFI & Made in Oman inside sleek minimal white container.
 * Light Mode: All logos sit directly on the light surface without white boxes.
 */
export function ThreeLogosStrip({
  className = '',
  variant = 'header',
  isDarkBg = true,
}: {
  className?: string;
  variant?: 'header' | 'footer';
  isDarkBg?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3.5 md:gap-4 shrink-0 ${className}`}>
      <LogoPill type="omni" variant={variant} isDarkBg={isDarkBg} />
      <div
        className={`h-6 sm:h-7 w-px ${isDarkBg ? 'bg-white/20' : 'bg-slate-300'} shrink-0`}
        aria-hidden="true"
      />
      <LogoPill type="ofi" variant={variant} isDarkBg={isDarkBg} />
      <div
        className={`h-6 sm:h-7 w-px ${isDarkBg ? 'bg-white/20' : 'bg-slate-300'} shrink-0`}
        aria-hidden="true"
      />
      <LogoPill type="made-in-oman" variant={variant} isDarkBg={isDarkBg} />
    </div>
  );
}
