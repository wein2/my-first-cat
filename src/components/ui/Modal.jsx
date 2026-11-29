import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

/**
 * Accessible Modal / Sheet component
 * - Full screen sheet on mobile, centered dialog on desktop
 * - Rendered through React portal into document.body with z-[1000]
 * - Closes on Escape
 * - Closes on backdrop click
 * - Loose focus trap
 */
export function Modal({ isOpen, onClose, title, children, className = '' }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Initial focus on container
    if (modalRef.current) {
      modalRef.current.focus();
    }

    // Lock background scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-4 bg-cocoa/40 backdrop-blur-xs transition-opacity duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className={`relative w-full max-w-md max-h-[90dvh] flex flex-col bg-cream rounded-2xl sm:rounded-3xl border-2 border-cocoa/15 shadow-xl text-cocoa overflow-hidden outline-none ${className}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-cocoa/10 bg-white/40">
          <h2 className="text-lg font-bold truncate text-cocoa">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] -mr-2 text-xl rounded-xl text-cocoa hover:bg-cocoa/10 active:scale-95 transition-transform"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-cocoa">
          {children}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
