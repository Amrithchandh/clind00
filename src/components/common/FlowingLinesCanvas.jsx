import React, { useEffect, useRef } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Reusable flowing sine-wave canvas backdrop positioned behind section content.
 * - Strictly decorative (pointer-events: none)
 * - HiDPI crispness + container ResizeObserver
 * - Pauses rAF automatically when off-screen or tab is hidden
 * - Fine-pointer bend interaction disabled on touch devices and reduced-motion mode
 */
export default function FlowingLinesCanvas({
  containerRef,
  lineCount = 20,
  color = '#12a466',
  lineWidth = 1.5,
  minOpacity = 0.08,
  maxOpacity = 0.4,
  centerRatio = 0.8,
  spreadRatio = 0.14,
  maxSpreadPx = 115,
  phaseOffset = 0,
  speed = 1.15,
  particleCount = 12,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hostEl = containerRef?.current || canvas?.parentElement;
    if (!canvas || !hostEl) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const finePointerMq = window.matchMedia(FINE_POINTER_QUERY);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTimestamp = 0;
    let phase = phaseOffset;
    let isVisible = true;
    let isDestroyed = false;

    const particles = Array.from({ length: particleCount }, (_, idx) => {
      const seed = (idx + 1) * 1.6180339;
      return {
        nx: (seed * 0.37 + phaseOffset * 0.13) % 1,
        ny: (seed * 0.61 + phaseOffset * 0.07) % 1,
        r: 1.4 + (idx % 3) * 0.7,
        vx: (0.012 + (idx % 4) * 0.004) * (idx % 2 === 0 ? 1 : -1),
        vy: 0.005 + (idx % 3) * 0.003,
        alpha: 0.14 + (idx % 4) * 0.05,
      };
    });

    const pointer = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      targetStrength: 0,
      strength: 0,
      initialized: false,
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = 0;
    };

    const updateCanvasSize = () => {
      const rect = hostEl.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Drifting ambient emerald nodes across full section backdrop
      ctx.fillStyle = color;
      for (let p = 0; p < particles.length; p += 1) {
        const pt = particles[p];
        const px = pt.nx * width;
        const py = pt.ny * height;
        ctx.globalAlpha = pt.alpha;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const baseCenterY = height * centerRatio;
      const spreadSpan = Math.min(height * spreadRatio, maxSpreadPx);
      const stepX = Math.max(6, Math.round(width / 110));
      const influenceRadius = Math.max(160, Math.min(width * 0.25, 360));
      const radiusSq = influenceRadius * influenceRadius;
      const maxBend = Math.min(height * 0.06, 38);
      const baseAmp = width < 640 ? 10 : 18;

      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < lineCount; i += 1) {
        const t = lineCount > 1 ? i / (lineCount - 1) : 1;
        const opacity = minOpacity + (maxOpacity - minOpacity) * t;
        const offsetY = (t - 0.5) * spreadSpan;
        const amp = baseAmp * (0.65 + 0.55 * t);
        const freq = (Math.PI * 2) / Math.max(width * (0.76 - t * 0.14), 400);
        const linePhase = phase * (0.75 + 0.45 * t) + i * 0.24;

        ctx.globalAlpha = opacity;
        ctx.beginPath();

        for (let x = 0; x <= width + stepX; x += stepX) {
          const clampedX = Math.min(x, width);
          const primaryWave = Math.sin(clampedX * freq + linePhase) * amp;
          const secondaryWave =
            Math.cos(clampedX * freq * 1.85 - linePhase * 0.65) * (amp * 0.3);

          let pointerOffset = 0;
          if (pointer.strength > 0.002) {
            const dx = clampedX - pointer.currentX;
            const horizontalWeight = Math.exp(-(dx * dx) / (2 * radiusSq));
            const rawDy = pointer.currentY - (baseCenterY + offsetY);
            const normalizedPull = Math.tanh(rawDy / 140);
            pointerOffset =
              normalizedPull * maxBend * horizontalWeight * pointer.strength * (0.55 + 0.45 * t);
          }

          const y = baseCenterY + offsetY + primaryWave + secondaryWave + pointerOffset;
          if (x === 0) {
            ctx.moveTo(clampedX, y);
          } else {
            ctx.lineTo(clampedX, y);
          }
        }

        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const tick = (timestamp) => {
      if (isDestroyed || !isVisible || document.hidden || reducedMotionMq.matches) {
        rafId = null;
        return;
      }

      const deltaSec = lastTimestamp
        ? Math.min((timestamp - lastTimestamp) / 1000, 0.05)
        : 0.016;
      lastTimestamp = timestamp;

      // Drift sine wave phase and subtle particles
      phase += deltaSec * speed;
      for (let p = 0; p < particles.length; p += 1) {
        const pt = particles[p];
        pt.nx = (pt.nx + pt.vx * deltaSec + 1) % 1;
        pt.ny = (pt.ny - pt.vy * deltaSec + 1) % 1;
      }

      // Smooth easing for pointer bending and leave recovery
      const ease = 1 - Math.exp(-deltaSec * 6.5);
      pointer.strength += (pointer.targetStrength - pointer.strength) * ease;
      if (pointer.initialized) {
        pointer.currentX += (pointer.targetX - pointer.currentX) * ease;
        pointer.currentY += (pointer.targetY - pointer.currentY) * ease;
      }

      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrRender = () => {
      if (isDestroyed) return;
      if (reducedMotionMq.matches) {
        stopLoop();
        pointer.targetStrength = 0;
        pointer.strength = 0;
        drawFrame();
        return;
      }

      if (isVisible && !document.hidden && rafId === null) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      if (reducedMotionMq.matches || !finePointerMq.matches) return;
      if (e.pointerType && e.pointerType !== 'mouse') return;

      const rect = hostEl.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      if (!pointer.initialized) {
        pointer.currentX = pointer.targetX;
        pointer.currentY = pointer.targetY;
        pointer.initialized = true;
      }
      pointer.targetStrength = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetStrength = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startOrRender();
      }
    };

    const handleMediaChange = () => {
      if (!finePointerMq.matches || reducedMotionMq.matches) {
        pointer.targetStrength = 0;
        pointer.strength = 0;
      }
      startOrRender();
    };

    const handleWindowResize = () => {
      updateCanvasSize();
      drawFrame();
    };

    updateCanvasSize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            updateCanvasSize();
            drawFrame();
          })
        : null;
    if (resizeObserver) resizeObserver.observe(hostEl);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isVisible = entry ? entry.isIntersecting : true;
              if (isVisible) {
                startOrRender();
              } else {
                stopLoop();
              }
            },
            { threshold: 0 }
          )
        : null;
    if (intersectionObserver) intersectionObserver.observe(hostEl);

    hostEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    hostEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    hostEl.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleWindowResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionMq.addEventListener('change', handleMediaChange);
    finePointerMq.addEventListener('change', handleMediaChange);

    startOrRender();

    return () => {
      isDestroyed = true;
      stopLoop();
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      hostEl.removeEventListener('pointermove', handlePointerMove);
      hostEl.removeEventListener('pointerleave', handlePointerLeave);
      hostEl.removeEventListener('pointercancel', handlePointerLeave);
      window.removeEventListener('resize', handleWindowResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionMq.removeEventListener('change', handleMediaChange);
      finePointerMq.removeEventListener('change', handleMediaChange);
    };
  }, [
    containerRef,
    lineCount,
    color,
    lineWidth,
    minOpacity,
    maxOpacity,
    centerRatio,
    spreadRatio,
    maxSpreadPx,
    phaseOffset,
    speed,
    particleCount,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 block h-full w-full ${className}`}
    />
  );
}
