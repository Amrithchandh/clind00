import React from 'react';

/**
 * Clean atmospheric mint washes and sweeping emerald SVG curves for each page view.
 */
export default function SectionBackdrop({ variant = 'light' }) {
  const isDark = variant === 'dark';

  return (
    <>
      <div
        className={`absolute -top-24 right-[-6%] w-[48rem] h-[34rem] rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-emerald-500/10' : 'bg-emerald-100/55'
        }`}
      />
      <div
        className={`absolute -bottom-28 -left-24 w-[40rem] h-[28rem] rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-brand-400/10' : 'bg-emerald-50/90'
        }`}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Top-left subtle sweeping arc */}
        <path
          d="M -40 185 Q 120 155 225 -20"
          fill="none"
          stroke={isDark ? '#34d399' : '#10b981'}
          strokeOpacity={isDark ? '0.18' : '0.22'}
          strokeWidth="1.25"
        />

        {/* Bottom-right soft mint wave + thin parallel curve */}
        <path
          d="M 760 900 C 995 835 1145 645 1480 615 L 1480 900 Z"
          fill={isDark ? '#34d399' : '#d1fae5'}
          fillOpacity={isDark ? '0.06' : '0.35'}
        />
        <path
          d="M 705 900 C 960 820 1125 600 1480 565"
          fill="none"
          stroke={isDark ? '#34d399' : '#10b981'}
          strokeOpacity={isDark ? '0.18' : '0.24'}
          strokeWidth="1.25"
        />
      </svg>
    </>
  );
}
