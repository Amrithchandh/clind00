import { useEffect, useRef } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Enables pointer-driven animations strictly on fine-pointer hover devices
 * when the user has not requested reduced motion.
 */
export function canUsePointerEffects() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    window.matchMedia(FINE_POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

/**
 * Updates --mouse-x and --mouse-y CSS variables on a card element via rAF
 * without triggering React re-renders, and clears active state on leave.
 */
export function usePointerSpotlight() {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const resetSpotlight = () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      el.removeAttribute('data-spotlight-active');
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!canUsePointerEffects()) {
        resetSpotlight();
        return;
      }

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mouse-x', `${(clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--mouse-y', `${(clientY - rect.top).toFixed(1)}px`);
        el.setAttribute('data-spotlight-active', 'true');
      });
    };

    const handlePointerLeave = () => {
      resetSpotlight();
    };

    const reducedMotionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const finePointerMq = window.matchMedia(FINE_POINTER_QUERY);
    const handleMediaChange = () => {
      if (!canUsePointerEffects()) resetSpotlight();
    };

    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    el.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    reducedMotionMq.addEventListener('change', handleMediaChange);
    finePointerMq.addEventListener('change', handleMediaChange);

    return () => {
      resetSpotlight();
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('pointercancel', handlePointerLeave);
      reducedMotionMq.removeEventListener('change', handleMediaChange);
      finePointerMq.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return ref;
}

/**
 * Applies a subtle damped translation (<= maxOffset px) via --shift-x / --shift-y
 * CSS custom properties on fine-pointer hover devices without React re-renders.
 */
export function useMicroShift({ maxOffset = 3.5, disabled = false } = {}) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const resetShift = () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      el.style.setProperty('--shift-x', '0px');
      el.style.setProperty('--shift-y', '0px');
    };

    if (disabled) {
      resetShift();
      return undefined;
    }

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!canUsePointerEffects()) {
        resetShift();
        return;
      }

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const normX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
        const normY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

        el.style.setProperty('--shift-x', `${(normX * maxOffset).toFixed(2)}px`);
        el.style.setProperty('--shift-y', `${(normY * maxOffset).toFixed(2)}px`);
      });
    };

    const handlePointerLeave = () => {
      resetShift();
    };

    const reducedMotionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const finePointerMq = window.matchMedia(FINE_POINTER_QUERY);
    const handleMediaChange = () => {
      if (!canUsePointerEffects()) resetShift();
    };

    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    el.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    reducedMotionMq.addEventListener('change', handleMediaChange);
    finePointerMq.addEventListener('change', handleMediaChange);

    return () => {
      resetShift();
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('pointercancel', handlePointerLeave);
      reducedMotionMq.removeEventListener('change', handleMediaChange);
      finePointerMq.removeEventListener('change', handleMediaChange);
    };
  }, [maxOffset, disabled]);

  return ref;
}
