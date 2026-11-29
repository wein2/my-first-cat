import React from 'react';

/**
 * Reusable Button component adhering to project constraints:
 * - Touch target >= 48px
 * - Rounded-2xl
 * - Press scale effect with reduced-motion fallback
 * - Palette variants: primary (ginger), secondary (cream/border), ghost (transparent)
 */
export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  children,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-150 select-none min-h-[48px] px-5 py-2.5 text-base active:scale-95 motion-reduce:transform-none motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa/40';

  const variantStyles = {
    primary:
      'bg-ginger text-cocoa shadow-sm hover:brightness-105 active:brightness-95 border border-cocoa/10',
    secondary:
      'bg-cream text-cocoa border-2 border-cocoa/20 hover:border-cocoa/40 hover:bg-white/40 active:bg-white/60',
    ghost:
      'bg-transparent text-cocoa hover:bg-cocoa/10 active:bg-cocoa/15',
    emergency:
      'bg-pink text-cocoa font-bold hover:brightness-105 active:brightness-95 border border-cocoa/15 shadow-sm',
    sage:
      'bg-sage text-cocoa font-bold hover:brightness-105 active:brightness-95 border border-cocoa/10 shadow-sm',
  };

  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none active:scale-100'
    : 'cursor-pointer';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${disabledStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
