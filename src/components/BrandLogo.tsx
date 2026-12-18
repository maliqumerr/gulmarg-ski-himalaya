import React from 'react';

interface BrandLogoProps {
  light?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ light = false }) => {
  return (
    <div className="flex items-center gap-3 group">
      <img
        src="/images/logo.jpg"
        alt="Gulmarg Ski Himalaya Logo"
        className="w-12 h-12 rounded-xl object-cover bg-white shadow-sm border border-slate-200/60"
      />
      <div className="leading-tight">
        <span
          className={`block font-display font-extrabold tracking-wide text-base sm:text-lg uppercase ${
            light ? 'text-white' : 'text-[#0A192F]'
          }`}
        >
          Gulmarg Ski
        </span>
        <span
          className={`block text-[11px] font-semibold tracking-[0.22em] uppercase ${
            light ? 'text-[#A8DADC]' : 'text-[#0B2545]'
          }`}
        >
          Himalaya • Since 1999
        </span>
      </div>
    </div>
  );
};
