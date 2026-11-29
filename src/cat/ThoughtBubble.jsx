import React from 'react';
import { CH4 } from '../config/content.js';

/**
 * ThoughtBubble - Renders a cute floating thought bubble for the kitten.
 * 
 * Props:
 * - bubble: key from CH4.bubbles ('food', 'water', 'litter', 'toy', 'hearts', 'zzz', 'alert', 'space')
 *           or a raw emoji string. If falsy or empty, renders null.
 * - className: optional extra classes.
 */
export default function ThoughtBubble({ bubble, className = '' }) {
  if (!bubble) return null;

  const icon = CH4.bubbles[bubble] || bubble;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none pointer-events-none animate-bounce-gentle ${className}`}
      aria-label={`Kitten thinking: ${bubble}`}
    >
      {/* Cloud bubble container */}
      <div className="relative bg-cream border-2 border-cocoa text-cocoa px-3.5 py-1.5 rounded-2xl shadow-sm text-xl font-bold flex items-center justify-center min-w-[48px] min-h-[36px]">
        <span>{icon}</span>
      </div>

      {/* Trailing cloud dots pointing down towards kitten */}
      <div className="flex flex-col items-start w-full pl-4 -mt-0.5 space-y-0.5">
        <span className="w-2.5 h-2.5 rounded-full bg-cream border-2 border-cocoa block" />
        <span className="w-1.5 h-1.5 rounded-full bg-cream border border-cocoa block ml-0.5" />
      </div>
    </div>
  );
}
