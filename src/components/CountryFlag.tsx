import React from 'react';

export type CountryCode =
  | 'DE' | 'RU' | 'IL' | 'IN' | 'JP' | 'KR' | 'IT' | 'NZ' | 'FR' | 'MY' | 'ES' | 'SA' | 'AU' | 'TH'
  | 'PH' | 'VN' | 'GB' | 'ID' | 'US' | 'CA' | 'NL' | 'TR';

interface CountryFlagProps {
  code: CountryCode;
  name: string;
}

export const COUNTRY_LIST: { code: CountryCode; name: string }[] = [
  // Row 1 (14 flags matching video 00:00)
  { code: 'DE', name: 'Germany' },
  { code: 'RU', name: 'Russia' },
  { code: 'IL', name: 'Israel' },
  { code: 'IN', name: 'India' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'IT', name: 'Italy' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'FR', name: 'France' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'ES', name: 'Spain' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'AU', name: 'Australia' },
  { code: 'TH', name: 'Thailand' },
  // Row 2 (8 flags matching video 00:00)
  { code: 'PH', name: 'Philippines' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'TR', name: 'Turkey' },
];

export const CountryFlag: React.FC<CountryFlagProps> = ({ code, name }) => {
  const renderSvg = () => {
    switch (code) {
      case 'DE':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="7.33" fill="#111827" />
            <rect y="7.33" width="30" height="7.33" fill="#DC2626" />
            <rect y="14.66" width="30" height="7.34" fill="#FACC15" />
          </svg>
        );
      case 'RU':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="7.33" fill="#FFFFFF" />
            <rect y="7.33" width="30" height="7.33" fill="#1D4ED8" />
            <rect y="14.66" width="30" height="7.34" fill="#DC2626" />
          </svg>
        );
      case 'IL':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#FFFFFF" />
            <rect y="2.2" width="30" height="3" fill="#1D4ED8" />
            <rect y="16.8" width="30" height="3" fill="#1D4ED8" />
            <polygon points="15,6.8 18.4,12.8 11.6,12.8" fill="none" stroke="#1D4ED8" strokeWidth="1.1" />
            <polygon points="15,15.2 18.4,9.2 11.6,9.2" fill="none" stroke="#1D4ED8" strokeWidth="1.1" />
          </svg>
        );
      case 'IN':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="7.33" fill="#F97316" />
            <rect y="7.33" width="30" height="7.33" fill="#FFFFFF" />
            <rect y="14.66" width="30" height="7.34" fill="#15803D" />
            <circle cx="15" cy="11" r="2.4" fill="none" stroke="#1E3A8A" strokeWidth="0.9" />
          </svg>
        );
      case 'JP':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#FFFFFF" />
            <circle cx="15" cy="11" r="5" fill="#DC2626" />
          </svg>
        );
      case 'KR':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#FFFFFF" />
            <circle cx="15" cy="11" r="4.5" fill="#DC2626" />
            <path d="M10.5 11 A4.5 4.5 0 0 0 19.5 11 Z" fill="#1D4ED8" />
            <rect x="6" y="4" width="4" height="1.2" transform="rotate(-30 8 4.6)" fill="#111827" />
            <rect x="20" y="4" width="4" height="1.2" transform="rotate(30 22 4.6)" fill="#111827" />
            <rect x="6" y="16.5" width="4" height="1.2" transform="rotate(30 8 17.1)" fill="#111827" />
            <rect x="20" y="16.5" width="4" height="1.2" transform="rotate(-30 22 17.1)" fill="#111827" />
          </svg>
        );
      case 'IT':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="10" height="22" fill="#16A34A" />
            <rect x="10" width="10" height="22" fill="#FFFFFF" />
            <rect x="20" width="10" height="22" fill="#DC2626" />
          </svg>
        );
      case 'FR':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="10" height="22" fill="#1E3A8A" />
            <rect x="10" width="10" height="22" fill="#FFFFFF" />
            <rect x="20" width="10" height="22" fill="#DC2626" />
          </svg>
        );
      case 'MY':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#FFFFFF" />
            <rect y="0" width="30" height="3.1" fill="#DC2626" />
            <rect y="6.2" width="30" height="3.1" fill="#DC2626" />
            <rect y="12.4" width="30" height="3.1" fill="#DC2626" />
            <rect y="18.6" width="30" height="3.4" fill="#DC2626" />
            <rect width="14" height="12.4" fill="#1E3A8A" />
            <circle cx="6.2" cy="6.2" r="3" fill="#FACC15" />
            <circle cx="7.4" cy="6.2" r="2.4" fill="#1E3A8A" />
          </svg>
        );
      case 'NL':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="7.33" fill="#DC2626" />
            <rect y="7.33" width="30" height="7.33" fill="#FFFFFF" />
            <rect y="14.66" width="30" height="7.34" fill="#1D4ED8" />
          </svg>
        );
      case 'ES':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="5.5" fill="#DC2626" />
            <rect y="5.5" width="30" height="11" fill="#FACC15" />
            <rect y="16.5" width="30" height="5.5" fill="#DC2626" />
            <rect x="6" y="8" width="3.5" height="6" rx="0.6" fill="#991B1B" />
          </svg>
        );
      case 'SA':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#15803D" />
            <rect x="7" y="13.8" width="16" height="1.5" rx="0.7" fill="#FFFFFF" />
            <rect x="8" y="7.2" width="14" height="3.5" rx="1" fill="#FFFFFF" opacity="0.92" />
          </svg>
        );
      case 'US':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#FFFFFF" />
            <rect y="0" width="30" height="3" fill="#DC2626" />
            <rect y="6" width="30" height="3" fill="#DC2626" />
            <rect y="12" width="30" height="3" fill="#DC2626" />
            <rect y="18" width="30" height="4" fill="#DC2626" />
            <rect width="13.5" height="12" fill="#1E3A8A" />
          </svg>
        );
      case 'GB':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#1E3A8A" />
            <path d="M0 0 L30 22 M30 0 L0 22" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M0 0 L30 22 M30 0 L0 22" stroke="#DC2626" strokeWidth="1.6" />
            <rect x="12.5" width="5" height="22" fill="#FFFFFF" />
            <rect y="8.5" width="30" height="5" fill="#FFFFFF" />
            <rect x="13.5" width="3" height="22" fill="#DC2626" />
            <rect y="9.5" width="30" height="3" fill="#DC2626" />
          </svg>
        );
      case 'AU':
      case 'NZ':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#1E3A8A" />
            <rect width="14" height="11" fill="#1E40AF" />
            <rect x="6" width="2" height="11" fill="#FFFFFF" />
            <rect y="4.5" width="14" height="2" fill="#FFFFFF" />
            <rect x="6.5" width="1" height="11" fill="#DC2626" />
            <rect y="5" width="14" height="1" fill="#DC2626" />
            <circle cx="22" cy="6.5" r="1.2" fill={code === 'NZ' ? '#DC2626' : '#FFFFFF'} />
            <circle cx="25" cy="11" r="1.2" fill={code === 'NZ' ? '#DC2626' : '#FFFFFF'} />
            <circle cx="21" cy="15.5" r="1.2" fill={code === 'NZ' ? '#DC2626' : '#FFFFFF'} />
          </svg>
        );
      case 'TH':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="3.6" fill="#DC2626" />
            <rect y="3.6" width="30" height="3.6" fill="#FFFFFF" />
            <rect y="7.2" width="30" height="7.6" fill="#1E3A8A" />
            <rect y="14.8" width="30" height="3.6" fill="#FFFFFF" />
            <rect y="18.4" width="30" height="3.6" fill="#DC2626" />
          </svg>
        );
      case 'PH':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="11" fill="#1D4ED8" />
            <rect y="11" width="30" height="11" fill="#DC2626" />
            <polygon points="0,0 13,11 0,22" fill="#FFFFFF" />
            <circle cx="5" cy="11" r="2.2" fill="#FACC15" />
          </svg>
        );
      case 'VN':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#DC2626" />
            <polygon points="15,5 16.6,9.8 21.5,9.8 17.5,12.7 19,17.5 15,14.5 11,17.5 12.5,12.7 8.5,9.8 13.4,9.8" fill="#FACC15" />
          </svg>
        );
      case 'ID':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="11" fill="#DC2626" />
            <rect y="11" width="30" height="11" fill="#FFFFFF" />
          </svg>
        );
      case 'CA':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="7.5" height="22" fill="#DC2626" />
            <rect x="7.5" width="15" height="22" fill="#FFFFFF" />
            <rect x="22.5" width="7.5" height="22" fill="#DC2626" />
            <polygon points="15,5.5 17,10 20.5,10 17.8,12.5 18.8,16 15,13.8 11.2,16 12.2,12.5 9.5,10 13,10" fill="#DC2626" />
          </svg>
        );
      case 'TR':
        return (
          <svg viewBox="0 0 30 22" className="w-full h-full">
            <rect width="30" height="22" fill="#DC2626" />
            <circle cx="12" cy="11" r="4.5" fill="#FFFFFF" />
            <circle cx="13.5" cy="11" r="3.6" fill="#DC2626" />
            <polygon points="18.8,11 20.8,9.6 20.1,11.9 21.8,13.2 19.6,13.2 18.8,15.4 18,13.2 15.8,13.2 17.5,11.9 16.8,9.6" fill="#FFFFFF" />
          </svg>
        );
    }
  };

  return (
    <span
      title={name}
      aria-label={name}
      className="relative inline-flex w-14 h-10 sm:w-16 sm:h-11 rounded-[8px] overflow-hidden border border-slate-200/90 shadow-[0_4px_12px_rgba(0,0,0,0.12)] shrink-0 transition-transform duration-200 hover:scale-110"
    >
      {renderSvg()}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-black/10" />
    </span>
  );
};
