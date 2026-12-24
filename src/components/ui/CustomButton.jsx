import React from 'react';
import { Loader2 } from 'lucide-react';
import { useMicroShift } from '../../utils/pointerEffects';

/**
 * CustomButton component
 * High-performance, animated interactive button with variants, loading state, and subtle micro-shift.
 */
export default function CustomButton({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'brand' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  iconPosition = 'right',
  loading = false,
  disabled = false,
  microShift = true,
  onClick,
  type = 'button',
  pill = false,
  className = '',
  ...props
}) {
  const shiftRef = useMicroShift({
    maxOffset: 3.5,
    disabled: !microShift || disabled || loading,
  });

  const baseStyles =
    "relative inline-flex items-center justify-center font-ui font-semibold transition-all duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 whitespace-nowrap";

  const radius = pill ? "rounded-full" : "rounded-xl";

  const sizeStyles = {
    sm: `text-xs px-4 py-2 ${radius} gap-1.5`,
    md: `text-xs font-bold tracking-wide px-5 py-2.5 ${radius} gap-2`,
    lg: `text-sm font-semibold px-7 py-3.5 ${radius} gap-2.5 shadow-md`,
  };

  const variantStyles = {
    primary: "bg-petrol-900 hover:bg-petrol-800 text-white shadow-sm hover:shadow-md border border-petrol-800",
    emerald: "bg-[#064e3b] hover:bg-[#043d2e] text-white shadow-sm hover:shadow-md border border-[#064e3b]",
    secondary: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-sm hover:border-slate-400",
    brand: "bg-brand-600 hover:bg-brand-500 text-white shadow-sm hover:shadow-brand-500/20 border border-brand-500",
    outline: "bg-transparent hover:bg-slate-100 text-slate-700 border border-slate-300",
    ghost: "bg-transparent hover:bg-slate-100/70 text-slate-700 border border-transparent",
  };

  return (
    <button
      ref={shiftRef}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${microShift && !disabled && !loading ? 'micro-shift' : ''} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
      {!loading && Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && <Icon className="w-4 h-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5" />}
    </button>
  );
}
