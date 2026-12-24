import React from 'react';

/**
 * Static layout wrapper (scroll-triggered hiding/sliding disabled for a steady page).
 */
export default function ScrollReveal({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}
