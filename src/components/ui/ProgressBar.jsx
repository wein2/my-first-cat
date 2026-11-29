import React from 'react';

/**
 * Accessible Progress Bar
 * Displays completed progress towards total (7 chapters)
 */
export function ProgressBar({ current = 0, total = 7, className = '' }) {
  const percentage = Math.min(100, Math.max(0, Math.round((current / total) * 100)));

  return (
    <div
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-label={`Progress: chapter ${current} of ${total}`}
      className={`relative w-full h-3 bg-cocoa/15 rounded-full overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-sage rounded-full transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
