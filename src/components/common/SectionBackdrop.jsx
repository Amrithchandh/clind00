import React from 'react';

/**
 * Continuous animated atmospheric mint washes and sweeping emerald SVG curves.
 * - variant="continuous": spans the entire light page (Hero -> About -> Services -> Who We Help)
 * - variant="dark": subtle matching curves for the dark Contact & Footer sections
 */
export default function SectionBackdrop({ variant = 'continuous' }) {
  if (variant === 'dark') {
    return (
      <>
        <div className="backdrop-glow absolute -top-24 right-[-8%] w-[44rem] h-[32rem] bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="backdrop-glow-reverse absolute top-[45%] -left-24 w-[38rem] h-[28rem] bg-brand-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="backdrop-glow absolute -bottom-24 right-[-6%] w-[40rem] h-[28rem] bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 1200"
          preserveAspectRatio="xMidYMid slice"
          className="backdrop-wave absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M -40 165 Q 115 140 215 -20"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M -40 165 Q 115 140 215 -20"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.45"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="backdrop-curve-flow"
          />
          <path
            d="M 1480 420 C 1180 460 1010 610 710 700 C 420 785 160 815 -40 935 L -40 1060 C 190 935 470 875 780 785 C 1090 695 1280 560 1480 520 Z"
            fill="#34d399"
            fillOpacity="0.06"
          />
          <path
            d="M 1480 385 C 1165 425 995 580 695 670 C 405 755 150 790 -40 910"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.18"
            strokeWidth="1.25"
          />
          <path
            d="M 1480 385 C 1165 425 995 580 695 670 C 405 755 150 790 -40 910"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.5"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="backdrop-curve-flow"
          />
          <path
            d="M 880 1200 C 1070 1145 1190 1020 1460 1000 L 1460 1200 Z"
            fill="#34d399"
            fillOpacity="0.07"
          />
          <path
            d="M 835 1200 C 1045 1135 1175 985 1460 960"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.18"
            strokeWidth="1.25"
          />
          <path
            d="M 835 1200 C 1045 1135 1175 985 1460 960"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.5"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="backdrop-curve-flow"
          />
        </svg>
      </>
    );
  }

  return (
    <>
      {/* Continuous ambient mint glows spaced evenly down the page */}
      <div className="backdrop-glow absolute -top-24 right-[-8%] w-[46rem] h-[34rem] bg-emerald-100/75 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-glow-reverse absolute top-[22%] -left-28 w-[38rem] h-[28rem] bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-glow absolute top-[52%] right-[-10%] w-[42rem] h-[32rem] bg-emerald-100/65 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-glow-reverse absolute bottom-[-6%] -left-20 w-[40rem] h-[30rem] bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />

      {/* Continuous flowing emerald curves across the full light canvas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 2400"
        preserveAspectRatio="xMidYMid slice"
        className="backdrop-wave absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Top-left Hero arc */}
        <path
          d="M -40 165 Q 115 140 215 -20"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M -40 165 Q 115 140 215 -20"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.48"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-flow"
        />

        {/* Hero bottom-right wave flowing continuously into About & Services */}
        <path
          d="M 1480 430 C 1180 460 1030 620 760 760 C 480 905 160 940 -40 1120 L -40 1320 C 200 1140 540 1060 860 900 C 1160 750 1310 610 1480 575 Z"
          fill="#d1fae5"
          fillOpacity="0.32"
        />
        <path
          d="M 1480 390 C 1160 425 1005 595 735 735 C 455 880 145 920 -40 1095"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M 1480 390 C 1160 425 1005 595 735 735 C 455 880 145 920 -40 1095"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.48"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-flow"
        />

        {/* Lower continuation ribbon sweeping across Services -> Who We Help */}
        <path
          d="M -40 1540 C 260 1620 520 1500 840 1640 C 1130 1765 1290 1930 1480 1890 L 1480 2120 C 1250 2140 1060 1960 760 1825 C 460 1690 210 1785 -40 1705 Z"
          fill="#d1fae5"
          fillOpacity="0.28"
        />
        <path
          d="M -40 1510 C 260 1590 520 1470 845 1610 C 1135 1735 1295 1900 1480 1860"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.2"
          strokeWidth="1.25"
        />
        <path
          d="M -40 1510 C 260 1590 520 1470 845 1610 C 1135 1735 1295 1900 1480 1860"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-flow"
        />

        {/* Bottom-right soft wave leading cleanly into the dark Contact section */}
        <path
          d="M 860 2400 C 1075 2340 1210 2215 1480 2195 L 1480 2400 Z"
          fill="#d1fae5"
          fillOpacity="0.34"
        />
        <path
          d="M 815 2400 C 1045 2325 1190 2180 1480 2155"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M 815 2400 C 1045 2325 1190 2180 1480 2155"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.48"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-flow"
        />
      </svg>
    </>
  );
}
