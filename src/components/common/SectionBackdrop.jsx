import React, { useEffect, useRef } from 'react';
import { canUsePointerEffects } from '../../utils/pointerEffects';

/**
 * Continuous atmospheric mint washes and sweeping emerald SVG curves (old UI).
 * Animates smoothly only on mouse enter/hover for fine-pointer hover devices
 * and eases back to rest when the pointer leaves.
 */
export default function SectionBackdrop({ variant = 'continuous' }) {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const hostEl = layer?.parentElement;
    if (!layer || !hostEl) return undefined;

    let rafId = null;

    const resetState = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      layer.removeAttribute('data-bg-active');
      layer.style.setProperty('--bg-glow-x', '0px');
      layer.style.setProperty('--bg-glow-y', '0px');
      layer.style.setProperty('--bg-svg-x', '0px');
      layer.style.setProperty('--bg-svg-y', '0px');
    };

    const scheduleUpdate = (clientX, clientY) => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const rect = hostEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const relX = clientX - rect.left;
        const relY = clientY - rect.top;
        const normX = Math.max(-1, Math.min(1, (relX / rect.width) * 2 - 1));
        const normY = Math.max(-1, Math.min(1, (relY / rect.height) * 2 - 1));

        layer.setAttribute('data-bg-active', 'true');
        layer.style.setProperty('--mouse-x', `${relX.toFixed(1)}px`);
        layer.style.setProperty('--mouse-y', `${relY.toFixed(1)}px`);
        layer.style.setProperty('--bg-glow-x', `${(normX * 26).toFixed(1)}px`);
        layer.style.setProperty('--bg-glow-y', `${(normY * 22).toFixed(1)}px`);
        layer.style.setProperty('--bg-svg-x', `${(-normX * 12).toFixed(1)}px`);
        layer.style.setProperty('--bg-svg-y', `${(-normY * 10).toFixed(1)}px`);
      });
    };

    const handlePointerEnter = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!canUsePointerEffects()) {
        resetState();
        return;
      }
      scheduleUpdate(e.clientX, e.clientY);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!canUsePointerEffects()) {
        resetState();
        return;
      }
      scheduleUpdate(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      resetState();
    };

    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const handleMediaChange = () => {
      if (!canUsePointerEffects()) resetState();
    };

    hostEl.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    hostEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    hostEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    hostEl.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    reducedMotionMq.addEventListener('change', handleMediaChange);
    finePointerMq.addEventListener('change', handleMediaChange);

    return () => {
      resetState();
      hostEl.removeEventListener('pointerenter', handlePointerEnter);
      hostEl.removeEventListener('pointermove', handlePointerMove);
      hostEl.removeEventListener('pointerleave', handlePointerLeave);
      hostEl.removeEventListener('pointercancel', handlePointerLeave);
      reducedMotionMq.removeEventListener('change', handleMediaChange);
      finePointerMq.removeEventListener('change', handleMediaChange);
    };
  }, []);

  if (variant === 'dark') {
    return (
      <div
        ref={layerRef}
        aria-hidden="true"
        className="backdrop-interactive pointer-events-none absolute inset-0"
      >
        <div className="backdrop-aura backdrop-aura-dark" />
        <div className="backdrop-layer-glow absolute -top-24 right-[-8%] w-[44rem] h-[32rem] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="backdrop-layer-glow absolute top-[45%] -left-24 w-[38rem] h-[28rem] bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="backdrop-layer-glow absolute -bottom-24 right-[-6%] w-[40rem] h-[28rem] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 1200"
          preserveAspectRatio="xMidYMid slice"
          className="backdrop-layer-svg absolute inset-0 w-full h-full pointer-events-none"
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
            className="backdrop-curve-hover"
          />
          <path
            d="M 1480 420 C 1180 460 1010 610 710 700 C 420 785 160 815 -40 935 L -40 1060 C 190 935 470 875 780 785 C 1090 695 1280 560 1480 520 Z"
            fill="#34d399"
            fillOpacity="0.05"
          />
          <path
            d="M 1480 385 C 1165 425 995 580 695 670 C 405 755 150 790 -40 910"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 1480 385 C 1165 425 995 580 695 670 C 405 755 150 790 -40 910"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.45"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="backdrop-curve-hover"
          />
          <path
            d="M 880 1200 C 1070 1145 1190 1020 1460 1000 L 1460 1200 Z"
            fill="#34d399"
            fillOpacity="0.06"
          />
          <path
            d="M 835 1200 C 1045 1135 1175 985 1460 960"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 835 1200 C 1045 1135 1175 985 1460 960"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.45"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="backdrop-curve-hover"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="backdrop-interactive pointer-events-none absolute inset-0"
    >
      <div className="backdrop-aura backdrop-aura-light" />
      {/* Continuous ambient mint glows spaced evenly down the page */}
      <div className="backdrop-layer-glow absolute -top-24 right-[-8%] w-[46rem] h-[34rem] bg-emerald-100/55 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-layer-glow absolute top-[22%] -left-28 w-[38rem] h-[28rem] bg-emerald-50/90 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-layer-glow absolute top-[52%] right-[-10%] w-[42rem] h-[32rem] bg-emerald-100/45 rounded-full blur-3xl pointer-events-none" />
      <div className="backdrop-layer-glow absolute bottom-[-6%] -left-20 w-[40rem] h-[30rem] bg-emerald-50/85 rounded-full blur-3xl pointer-events-none" />

      {/* Continuous flowing emerald curves across the full light canvas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 2400"
        preserveAspectRatio="xMidYMid slice"
        className="backdrop-layer-svg absolute inset-0 w-full h-full pointer-events-none"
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
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-hover"
        />

        {/* Hero bottom-right wave flowing continuously into About & Services */}
        <path
          d="M 1480 430 C 1180 460 1030 620 760 760 C 480 905 160 940 -40 1120 L -40 1320 C 200 1140 540 1060 860 900 C 1160 750 1310 610 1480 575 Z"
          fill="#d1fae5"
          fillOpacity="0.30"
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
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-hover"
        />

        {/* Lower continuation ribbon sweeping across Services -> Who We Help */}
        <path
          d="M -40 1540 C 260 1620 520 1500 840 1640 C 1130 1765 1290 1930 1480 1890 L 1480 2120 C 1250 2140 1060 1960 760 1825 C 460 1690 210 1785 -40 1705 Z"
          fill="#d1fae5"
          fillOpacity="0.24"
        />
        <path
          d="M -40 1510 C 260 1590 520 1470 845 1610 C 1135 1735 1295 1900 1480 1860"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.18"
          strokeWidth="1.25"
        />
        <path
          d="M -40 1510 C 260 1590 520 1470 845 1610 C 1135 1735 1295 1900 1480 1860"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.42"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-hover"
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
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="backdrop-curve-hover"
        />
      </svg>
    </div>
  );
}
