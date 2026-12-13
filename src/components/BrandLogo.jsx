import React from 'react';

/**
 * Sugar Petals by Likhi Brand Logo
 * Inspired by the signature handwritten logo with chef hat and heart accents.
 */
export function BrandLogo({ size = 'md', showTagline = false, className = '' }) {
  const sizes = {
    sm: { hat: 'w-6 h-5', title: 'text-2xl', sub: 'text-xs', tag: 'text-[11px]' },
    md: { hat: 'w-8 h-6', title: 'text-3xl sm:text-4xl', sub: 'text-sm', tag: 'text-xs' },
    lg: { hat: 'w-11 h-8', title: 'text-4xl sm:text-5xl', sub: 'text-base', tag: 'text-sm' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div className="relative flex flex-col items-center">
        {/* Cute line-drawn chef hat + floating heart */}
        <div className="relative flex items-center justify-center mb-0.5">
          <svg
            viewBox="0 0 48 34"
            fill="none"
            className={`${s.hat} text-[#75417F]`}
            aria-hidden="true"
          >
            <path
              d="M14 25V20C10.2 19.6 7.5 16.7 7.5 13C7.5 9.1 10.7 6 14.7 6C16.1 6 17.4 6.4 18.5 7.1C19.8 4.6 22.3 3 25.2 3C28.4 3 31.1 5 32.2 7.8C33.1 7.3 34.2 7 35.3 7C39 7 42 9.9 42 13.5C42 16.9 39.4 19.7 36 20V25"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13 25H37C37.6 25 38 25.4 38 26V29C38 30.1 37.1 31 36 31H14C12.9 31 12 30.1 12 29V26C12 25.4 12.4 25 13 25Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="w-3.5 h-3.5 text-[#75417F] -mr-5 -mt-3 ml-1"
            aria-hidden="true"
          >
            <path
              d="M10 16.5C10 16.5 3 12.2 3 7.2C3 5 4.8 3.3 7 3.3C8.3 3.3 9.4 4 10 5C10.6 4 11.7 3.3 13 3.3C15.2 3.3 17 5 17 7.2C17 12.2 10 16.5 10 16.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span
          className={`font-[var(--font-script)] font-bold leading-none text-[#75417F] tracking-wide ${s.title}`}
        >
          Sugar Petals
        </span>

        <div className="flex items-center gap-2 mt-1">
          <span className="h-[1px] w-6 bg-[#75417F]/50 rounded-full" />
          <span className={`font-[var(--font-hand)] font-semibold text-[#75417F] tracking-wider ${s.sub}`}>
            by Likhi
          </span>
          <span className="h-[1px] w-6 bg-[#75417F]/50 rounded-full" />
        </div>
      </div>

      {showTagline && (
        <span className={`mt-1.5 font-[var(--font-hand)] text-[#7A6380] ${s.tag}`}>
          Homemade with Love ♡
        </span>
      )}
    </div>
  );
}

/**
 * Delicate satin ribbon & bow divider for section accents
 */
export function RibbonDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
      <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#D9B5E8]" />
      <svg viewBox="0 0 64 32" fill="none" className="w-12 h-6 text-[#75417F]">
        <path
          d="M32 16C26 9 15 6 11 11C7 16 14 23 24 19C28 17.5 30.5 16.5 32 16Z"
          fill="#F8D9EC"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M32 16C38 9 49 6 53 11C57 16 50 23 40 19C36 17.5 33.5 16.5 32 16Z"
          fill="#D9B5E8"
          fillOpacity="0.65"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M30 18L22 29M34 18L42 29"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="16" r="3" fill="#FFF9F5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#D9B5E8]" />
    </div>
  );
}

/**
 * Cute floral sprig SVG illustration
 */
export function LavenderSprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 98C44 74 68 48 96 22"
        stroke="#75417F"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="86" cy="30" rx="6" ry="10" transform="rotate(35 86 30)" fill="#D9B5E8" />
      <ellipse cx="74" cy="40" rx="6" ry="10" transform="rotate(-15 74 40)" fill="#F8D9EC" />
      <ellipse cx="66" cy="52" rx="6" ry="10" transform="rotate(40 66 52)" fill="#D9B5E8" />
      <ellipse cx="52" cy="64" rx="6" ry="10" transform="rotate(-20 52 64)" fill="#F8D9EC" />
      <ellipse cx="44" cy="76" rx="5.5" ry="9" transform="rotate(38 44 76)" fill="#D9B5E8" />
      <circle cx="96" cy="22" r="4.5" fill="#75417F" fillOpacity="0.35" />
    </svg>
  );
}

/**
 * Cute cupcake outline doodle for bakery badges
 */
export function CupcakeDoodle({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 20L12.5 30H23.5L26 20"
        fill="#F8D9EC"
        stroke="#75417F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 19C8 15.5 11 13.5 14 14C14.5 11 17 9 19.5 9C22.5 9 24.5 11 24.5 13.5C27 13.5 28.5 15.8 28.5 18.2C28.5 19.5 27.5 20.5 26 20.5H10C8.8 20.5 8 19.8 8 19Z"
        fill="#FFF9F5"
        stroke="#75417F"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="6.8" r="2.2" fill="#D9B5E8" stroke="#75417F" strokeWidth="1.4" />
    </svg>
  );
}
