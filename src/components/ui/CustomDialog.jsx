import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * CustomDialog component
 * Accessible, custom dialogue modal with backdrop-blur, Escape handling, and focus restoration.
 */
export default function CustomDialog({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
  className = '',
}) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);

      const trigger = previousFocusRef.current;
      if (trigger && typeof trigger.focus === 'function') {
        trigger.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      {/* Backdrop with smooth blur */}
      <div
        className="fixed inset-0 bg-petrol-950/75 backdrop-blur-sm modal-backdrop-enter transition-opacity motion-reduce:transition-none"
        onClick={onClose}
      />

      {/* Dialog Window */}
      <div
        ref={dialogRef}
        className={`relative z-10 my-auto w-full ${maxWidth} bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 transform-gpu modal-panel-enter ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dialog Header */}
        <div className="px-5 sm:px-8 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/60 rounded-t-2xl sm:rounded-t-3xl">
          <div>
            {title && (
              <h3 id="dialog-title" className="font-heading text-xl font-bold tracking-tight text-slate-900">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="font-sans text-xs text-slate-500 mt-1 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 -mr-1"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dialog Content */}
        <div className="p-5 sm:p-8 font-sans">
          {children}
        </div>
      </div>
    </div>
  );
}
