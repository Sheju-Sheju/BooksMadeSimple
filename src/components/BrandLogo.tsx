import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="6"
          fill="#17243A"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <path
          d="M16 10.5C13.8 9.2 10.8 8.8 8 9.4V21.2C10.8 20.6 13.8 21 16 22.3C18.2 21 21.2 20.6 24 21.2V9.4C21.2 8.8 18.2 9.2 16 10.5Z"
          stroke="#F8FAFC"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 10.5V22.3"
          stroke="#2563EB"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-bold tracking-tight text-white ${
          compact ? 'text-sm sm:text-base' : 'text-[15px] sm:text-lg'
        }`}
      >
        BooksMade<span className="text-[#2563EB]">Simple</span>
      </span>
    </span>
  );
};
