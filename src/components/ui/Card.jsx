import React from 'react';

/**
 * Cozy rounded card component
 */
export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-2xl bg-white/75 backdrop-blur-xs border border-cocoa/10 p-4 shadow-sm text-cocoa ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
