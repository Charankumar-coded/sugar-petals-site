import React, { useState } from 'react';
import { CupcakeDoodle } from './BrandLogo';

/**
 * CakeImage renders cake photography cleanly with a soft pastel fallback
 * if an image path hasn't been added or fails to load.
 */
export function CakeImage({ src, alt, className = '', imgClassName = '' }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8D9EC]/60 via-[#FFF9F5] to-[#D9B5E8]/50 text-[#75417F] p-6 text-center ${className}`}
      >
        <CupcakeDoodle className="w-12 h-12 mb-2 opacity-80" />
        <span className="font-[var(--font-hand)] text-lg font-semibold">Sugar Petals by Likhi</span>
        <span className="text-xs text-[#7A6380] mt-0.5">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F8D9EC]/30 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
