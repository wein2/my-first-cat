import React, { useEffect } from 'react';

/**
 * Feedback Toast
 * - Auto-hides after 2500ms
 * - Success: bg-sage with text-cocoa
 * - Retry: bg-pink with text-cocoa
 */
export function FeedbackToast({
  type = 'success',
  message,
  onClose,
  duration = 2500,
}) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const typeStyles =
    type === 'success'
      ? 'bg-sage text-cocoa border-cocoa/20'
      : 'bg-pink text-cocoa border-cocoa/20';

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none">
      <div
        role="status"
        aria-live="polite"
        className={`px-4 py-3 rounded-2xl border shadow-lg text-center font-bold text-sm sm:text-base pointer-events-auto transition-all ${typeStyles}`}
      >
        {message}
      </div>
    </div>
  );
}
