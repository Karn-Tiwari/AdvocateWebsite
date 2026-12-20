import React from 'react';
import { Language } from '../types/legal';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  lang?: Language;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  lang = 'en',
  compact = false,
}) => {
  const isDarkBg = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Shield + Scales + BT Monogram */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M32 4L55 13V30.5C55 45.2 45 55.2 32 59.5C19 55.2 9 45.2 9 30.5V13L32 4Z"
          fill={isDarkBg ? '#161616' : '#111111'}
          stroke="#C6A04A"
          strokeWidth="2"
        />
        <path
          d="M32 8.5L50.5 15.8V30.2C50.5 42.3 42.2 50.6 32 54.4C21.8 50.6 13.5 42.3 13.5 30.2V15.8L32 8.5Z"
          stroke="#C6A04A"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
        {/* Scales of Justice */}
        <path
          d="M32 13.5V23.5"
          stroke="#C6A04A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M21.5 18H42.5"
          stroke="#C6A04A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M21.5 18L18 25H25L21.5 18Z"
          stroke="#C6A04A"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M42.5 18L39 25H46L42.5 18Z"
          stroke="#C6A04A"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 26.5H36.5"
          stroke="#C6A04A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* BT Initials */}
        <text
          x="32"
          y="45"
          textAnchor="middle"
          fill="#C6A04A"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="18"
          fontWeight="700"
          letterSpacing="1.8"
        >
          BT
        </text>
      </svg>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-serif-legal text-lg sm:text-xl font-semibold tracking-wide ${
              isDarkBg ? 'text-white' : 'text-[#111111]'
            }`}
          >
            {lang === 'hi' ? 'अधिवक्ता भीमसेन तिवारी' : 'Adv. Bheemsen Tiwari'}
          </span>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C6A04A] font-medium">
            {lang === 'hi'
              ? 'जिला एवं सत्र न्यायालय, अयोध्या'
              : 'District & Sessions Court, Ayodhya'}
          </span>
        </div>
      )}
    </div>
  );
};
