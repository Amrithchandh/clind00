import React from 'react';

const VARIANTS = {
  hero: {
    topGlow: '-top-24 right-[-8%] w-[46rem] h-[34rem] bg-emerald-100/55',
    bottomGlow: '-bottom-32 -left-24 w-[38rem] h-[28rem] bg-emerald-50/90',
    topArc: 'M -40 155 Q 115 135 210 -20',
    bottomFill: 'M 880 720 C 1070 675 1190 520 1460 500 L 1460 720 Z',
    bottomStroke: 'M 835 720 C 1045 660 1175 480 1460 455',
    fillColor: '#d1fae5',
    fillOpacity: '0.35',
    strokeColor: '#10b981',
    strokeOpacity: '0.24',
  },
  lightA: {
    topGlow: '-top-28 -left-24 w-[40rem] h-[30rem] bg-emerald-100/45',
    bottomGlow: '-bottom-28 right-[-6%] w-[42rem] h-[30rem] bg-emerald-50/85',
    topArc: 'M 1480 165 Q 1310 140 1210 -20',
    bottomFill: 'M -20 520 C 240 535 390 670 590 720 L -20 720 Z',
    bottomStroke: 'M -20 475 C 260 495 415 655 635 720',
    fillColor: '#d1fae5',
    fillOpacity: '0.30',
    strokeColor: '#10b981',
    strokeOpacity: '0.20',
  },
  lightB: {
    topGlow: '-top-24 right-[-6%] w-[42rem] h-[30rem] bg-emerald-100/45',
    bottomGlow: '-bottom-28 -left-24 w-[38rem] h-[28rem] bg-emerald-50/85',
    topArc: 'M -40 140 Q 120 120 205 -20',
    bottomFill: 'M 900 720 C 1085 675 1205 535 1460 515 L 1460 720 Z',
    bottomStroke: 'M 855 720 C 1060 660 1190 495 1460 470',
    fillColor: '#d1fae5',
    fillOpacity: '0.30',
    strokeColor: '#10b981',
    strokeOpacity: '0.20',
  },
  dark: {
    topGlow: '-top-24 right-[-8%] w-[44rem] h-[32rem] bg-emerald-500/10',
    bottomGlow: '-bottom-32 -left-24 w-[38rem] h-[28rem] bg-brand-400/10',
    topArc: 'M -40 155 Q 115 135 210 -20',
    bottomFill: 'M 880 720 C 1070 675 1190 520 1460 500 L 1460 720 Z',
    bottomStroke: 'M 835 720 C 1045 660 1175 480 1460 455',
    fillColor: '#34d399',
    fillOpacity: '0.07',
    strokeColor: '#34d399',
    strokeOpacity: '0.18',
  },
};

/**
 * Renders the soft mint ambient washes and sweeping emerald SVG curves behind a section.
 */
export default function SectionBackdrop({ variant = 'lightA', visible = true }) {
  const cfg = VARIANTS[variant] || VARIANTS.lightA;
  const opacityClass = visible ? 'opacity-100' : 'opacity-0';

  return (
    <>
      <div
        className={`absolute ${cfg.topGlow} rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ease-out ${opacityClass}`}
      ></div>
      <div
        className={`absolute ${cfg.bottomGlow} rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ease-out ${opacityClass}`}
      ></div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-700 ease-out ${opacityClass}`}
      >
        <path
          d={cfg.topArc}
          fill="none"
          stroke={cfg.strokeColor}
          strokeOpacity={cfg.strokeOpacity}
          strokeWidth="1.25"
        />
        <path
          d={cfg.bottomFill}
          fill={cfg.fillColor}
          fillOpacity={cfg.fillOpacity}
        />
        <path
          d={cfg.bottomStroke}
          fill="none"
          stroke={cfg.strokeColor}
          strokeOpacity={cfg.strokeOpacity}
          strokeWidth="1.25"
        />
      </svg>
    </>
  );
}
