import React from 'react';
import { DepartmentConfig } from '../../data/storefrontData';

interface MedicalDeptIconProps {
  iconKey: DepartmentConfig['iconKey'];
  className?: string;
}

export const MedicalDeptIcon: React.FC<MedicalDeptIconProps> = ({
  iconKey,
  className = 'w-9 h-9',
}) => {
  switch (iconKey) {
    case 'gynecology':
      // Pink uterus & fallopian tubes line icon matching frame_02 & frame_04
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M24 22v15M18 15c0 4 2.5 8 6 8s6-4 6-8c0-2-1.5-3.5-6-3.5S18 13 18 15Z"
            stroke="#e84393"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 14c-4-3-9-3-11 1-1.5 3 1 6 3 6M30 14c4-3 9-3 11 1 1.5 3-1 6-3 6"
            stroke="#e84393"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="11" cy="22" r="2.8" stroke="#e84393" strokeWidth="1.8" />
          <circle cx="37" cy="22" r="2.8" stroke="#e84393" strokeWidth="1.8" />
        </svg>
      );

    case 'urology':
      // Navy kidneys & urinary tract line icon matching frame_02 & frame_06
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M16 12c-4 0-6.5 3.5-6.5 7.5S12 27 16 27c2 0 3-1.5 3-3.5 0-1.5-1.5-2-1.5-4s1.5-2.5 1.5-4C19 13.5 18 12 16 12Z"
            stroke="#24344d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M32 12c4 0 6.5 3.5 6.5 7.5S36 27 32 27c-2 0-3-1.5-3-3.5 0-1.5 1.5-2 1.5-4s-1.5-2.5-1.5-4c0-2 1-3.5 3-3.5Z"
            stroke="#24344d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 21.5c3 2 3.5 6 3.5 11.5v5M29.5 21.5c-3 2-3.5 6-3.5 11.5v5M20 38h8"
            stroke="#24344d"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'surgery':
      // Teal diagonal surgical scalpel & suture line icon matching frame_02 & frame_06
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M11 37L34 14l4 4-9 9-14 14-4-4Z"
            stroke="#00a86b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 33l14-14M12 22l4 4M17 17l4 4M22 12l4 4"
            stroke="#00a86b"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cardiology':
      // Crimson heart with ECG pulse waveform matching frame_03 & frame_09
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M24 39s-13-8.2-13-18.2C11 15 15.2 11 20 11c2.7 0 4 1.6 4 1.6S25.3 11 28 11c4.8 0 9 4 9 9.8C37 30.8 24 39 24 39Z"
            stroke="#d90429"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M13 24h5l2.5-5.5L24 30l3-7.5 2 1.5h6"
            stroke="#d90429"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'anesthesiology':
      // Blue anesthesia cylinder & breathing mask matching frame_03 & frame_11
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <rect
            x="27"
            y="14"
            width="10"
            height="22"
            rx="4"
            stroke="#1d8fe1"
            strokeWidth="2"
          />
          <path d="M32 10v4M29 10h6M27 21h10" stroke="#1d8fe1" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M19 20c-4 0-7 3.5-7 7.5 0 2.5 2.5 5 5 5h4c2.5 0 4-2.5 4-5 0-4-2-7.5-6-7.5Z"
            stroke="#1d8fe1"
            strokeWidth="2"
          />
          <path d="M19 32.5v4.5c0 2 2 3 4.5 3s8.5-1 8.5-4" stroke="#1d8fe1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'neurology':
      // Purple brain circuit icon matching frame_03 & frame_13
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M24 12c-4.5 0-8 2.5-9 6-3 1-5 3.8-5 7s2 5.5 4.5 6.5c.8 3.2 4.2 5.5 8.5 5.5h2c4.3 0 7.7-2.3 8.5-5.5 2.5-1 4.5-3.3 4.5-6.5s-2-6-5-7c-1-3.5-4.5-6-9-6Z"
            stroke="#6d28d9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 12v25M17 20c2 0 3.5 1.5 3.5 3.5M31 20c-2 0-3.5 1.5-3.5 3.5M18 29c1.5-1 3.5-.5 4.5 1M30 29c-1.5-1-3.5-.5-4.5 1"
            stroke="#6d28d9"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'orthopedics':
      // Green stylized joint bone matching frame_04 & frame_14
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M17.5 33.5c-2 2-5.2 1.2-6-1.3-.4-1.2.1-2.5 1.1-3.2-1.8-.8-2.6-3-1.6-4.8 1-1.9 3.5-2.3 5.2-1.1l11.2-11.2c-1.2-1.7-.8-4.2 1.1-5.2 1.8-1 4-.2 4.8 1.6.7-1 2-1.5 3.2-1.1 2.5.8 3.3 4 1.3 6-1 1-2.5 1.3-3.8.9L22.4 29.7c.4 1.3.1 2.8-.9 3.8Z"
            stroke="#1b7a3d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ot':
      // Magenta/Slate operating table + surgical overhead light matching frame_04 & frame_16
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M16 14a8 8 0 0 1 16 0H16ZM24 8v4M10 29h28M15 29l2-5h14l2 5M24 29v10M17 39h14"
            stroke="#a8057a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'others':
    default:
      // Hisense blue medical cross with caduceus
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M19 10h10v9h9v10h-9v9H19v-9h-9V19h9v-9Z"
            stroke="#0f5298"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M24 14v20M20 20c2.5-1.5 5.5 1.5 8 0M20 27c2.5-1.5 5.5 1.5 8 0" stroke="#0f5298" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};
