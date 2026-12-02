import React from 'react';
import { CREDITS } from '../../config/content.js';

export function DevCredit({ className = '' }) {
  return (
    <p className={`text-xs text-cocoa/60 text-center leading-relaxed ${className}`.trim()}>
      {CREDITS.developedBy} {CREDITS.studio}{' · '}
      <a
        href={`mailto:${CREDITS.email}`}
        target="_top"
        aria-label={CREDITS.emailAriaLabel}
        className="inline-block underline-offset-2 hover:underline focus:underline focus:outline-2 focus:outline-cocoa focus:outline-offset-2 rounded-sm"
      >
        {CREDITS.email}
      </a>
    </p>
  );
}
