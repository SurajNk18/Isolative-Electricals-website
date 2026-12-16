import React from 'react';
import { SITE_CONFIG } from '../data/companyData';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Exact reproduction of the uploaded ISOLATIVE ELECTRICALS PVT. LTD. RGB Logo.
 * Preserves the exact proportions, colors (#EA5B25 orange, #EC8B1E/#EB962A golden amber,
 * #234075 dark navy blue, #807976 warm grey), dotted 'İ's, and 'ie' plug emblem without
 * any cropping, recoloring, or distortion.
 *
 * If `SITE_CONFIG.customLogoUrl` is set in `src/data/companyData.ts`, it renders that image file directly.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-12', compact = false }) => {
  if (SITE_CONFIG.customLogoUrl) {
    return (
      <img
        src={SITE_CONFIG.customLogoUrl}
        alt="Isolative Electricals Private Limited Logo"
        className={`${className} w-auto object-contain select-none`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 680 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} w-auto select-none transition-all duration-200`}
      role="img"
      aria-label="Isolative Electricals Pvt. Ltd. - Isolating Problems, Delivering Solutions."
    >
      <defs>
        {/* Exact two-tone wave split across İSOLATİVE wordmark matching the uploaded RGB logo */}
        <clipPath id="isolative-wordmark-wave-bottom">
          <path d="M 165 58 C 215 48, 255 68, 310 66 C 365 64, 415 44, 475 52 C 535 60, 585 68, 670 55 L 670 110 L 165 110 Z" />
        </clipPath>
      </defs>

      {/* ===================================================================
          LEFT EMBLEM: 'ie' Electrical Plug & Cord Mark
         =================================================================== */}
      <g transform="translate(8, 6)">
        {/* Two vertical plug pins */}
        <rect x="28.5" y="10" width="4.5" height="15" rx="2.25" fill="#EA5B25" />
        <rect x="51" y="10" width="4.5" height="15" rx="2.25" fill="#EA5B25" />
        {/* Plug pin base collar */}
        <rect x="25.5" y="23" width="33" height="3.5" rx="1.5" fill="#EA5B25" />
        {/* Plug body (rectangle tapering into neck) */}
        <path
          d="M 21 26.5 C 19.5 26.5 18.5 27.5 18.5 29 L 18.5 39 C 18.5 41 19.2 42.5 20.5 44.5 L 26.5 53.5 C 27.3 54.7 28.5 55.2 30 55.2 L 54 55.2 C 55.5 55.2 56.7 54.7 57.5 53.5 L 63.5 44.5 C 64.8 42.5 65.5 41 65.5 39 L 65.5 29 C 65.5 27.5 64.5 26.5 63 26.5 Z"
          fill="#EA5B25"
        />

        {/* Lower Golden-Amber Crescent Accent on bottom of 'i' / 'e' curve */}
        <path
          d="M 48 148 C 72 158, 102 153, 121 134 L 111 124 C 95 137, 68 144, 48 148 Z"
          fill="#EC8B1E"
        />

        {/* Main Orange 'i' stem curving into lower loop of 'e' */}
        <path
          d="M 28.5 60 L 55.5 60 L 55.5 106 C 55.5 126, 70 137, 88 137 C 97 137, 105 133.5, 111.5 127.5 L 122 135.5 C 111 147, 94 153, 76 151 C 48 148, 28.5 130, 28.5 104 Z"
          fill="#EA5B25"
        />

        {/* Upper Golden-Amber Arch of 'e' */}
        <path
          d="M 65 55.5 C 83 45.5, 109 47, 125.5 60.5 C 110 53.5, 86 55, 65 73 Z"
          fill="#EC8B1E"
        />

        {/* Main Orange Arch & Horizontal Bar of 'e' */}
        <path
          d="M 65 71 C 81 57, 107 54, 124 67 C 136 76.5, 142 92, 140 107.5 C 139.5 111, 137 113, 133 113 L 77 113 L 84.5 92.5 L 116.5 92.5 C 115.5 80, 105 71, 91.5 71 C 81.5 71, 72 75.5, 65 83.5 Z"
          fill="#EA5B25"
        />
      </g>

      {/* ===================================================================
          RIGHT WORDMARK LOCKUP: İSOLATİVE / ELECTRICALS PVT. LTD. / Tagline
         =================================================================== */}
      <g>
        {/* Top Layer (Burnt Orange #EA5B25) of İSOLATİVE + Dots */}
        <g fill="#EA5B25">
          {/* Dots over first İ and second İ */}
          <circle cx="187" cy="23" r="8.5" />
          <circle cx="517" cy="23" r="8.5" />
          <text
            x="175"
            y="92"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="74"
            letterSpacing="1.5"
          >
            ISOLATIVE
          </text>
        </g>

        {/* Bottom Wave Layer (Golden Amber #EB962A) of İSOLATİVE */}
        <g clipPath="url(#isolative-wordmark-wave-bottom)" fill="#EB962A">
          <text
            x="175"
            y="92"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="74"
            letterSpacing="1.5"
          >
            ISOLATIVE
          </text>
        </g>

        {/* Second Line: ELECTRICALS PVT. LTD. in Dark Navy Blue (#234075) */}
        <text
          x="177"
          y="131"
          fill="#234075"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="35.5"
          letterSpacing="1.8"
        >
          ELECTRICALS PVT. LTD.
        </text>

        {/* Third Line: Tagline in Warm Grey (#807976) */}
        {!compact && (
          <text
            x="178"
            y="156"
            fill="#807976"
            fontFamily="'Public Sans', sans-serif"
            fontWeight="600"
            fontSize="17.5"
            letterSpacing="1.65"
          >
            Isolating Problems, Delivering Solutions.
          </text>
        )}
      </g>
    </svg>
  );
};
