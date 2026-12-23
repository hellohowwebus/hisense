import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean; // backwards compatible
  light?: boolean;
}

export const HisenseLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  light = false,
}) => {
  // Generous crisp sizing for the official transparent Hisense International logo
  const heightMap = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-12 sm:h-14 md:h-[58px]',
    xl: 'h-16 sm:h-20',
  };

  const imageElement = (
    <img
      src="/assets/images/brand/hisense_official_logo.png"
      alt="Hisense International"
      className={`${heightMap[size]} w-auto object-contain transition-transform duration-200 hover:scale-105`}
      loading="eager"
    />
  );

  // When used on dark backgrounds (such as footer), wrap in a subtle clinical white container to preserve authentic corporate colors
  if (light) {
    return (
      <div className={`inline-flex items-center bg-white/95 px-3.5 py-2 rounded-2xl shadow-sm border border-slate-200/80 ${className}`}>
        {imageElement}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      {imageElement}
    </div>
  );
};
