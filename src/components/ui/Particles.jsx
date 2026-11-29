import React, { useState, useEffect, useRef } from 'react';

/**
 * Particles - Floating burst of particles (hearts, stars, zzz) that rise and fade
 * over 1.2s then unmount. No-op when prefers-reduced-motion is enabled.
 * 
 * Props:
 * - type: 'hearts' | 'stars' | 'zzz' (default 'hearts')
 * - burst: number of particles in burst (default 5). Changing burst triggers a new burst.
 * - onComplete: optional callback when burst completes
 * - behavior: optional kitten behavior to anchor burst directly to head or body
 */
export default function Particles({
  type = 'hearts',
  burst = 5,
  onComplete,
  behavior = 'idle',
}) {
  const [particles, setParticles] = useState([]);
  const timerRef = useRef(null);

  // Icon mapping
  const ICONS = {
    hearts: ['💕', '💖', '💗', '❤️'],
    stars: ['✨', '⭐', '🌟'],
    zzz: ['💤', 'Z', 'z'],
  };

  useEffect(() => {
    // Reduced motion check - no-op when user prefers reduced motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !burst || burst <= 0) {
      setParticles([]);
      return;
    }

    const icons = ICONS[type] || ICONS.hearts;
    const count = Math.min(Math.max(burst, 1), 10); // clamp 1 to 10
    const isHeadSpawn = type === 'zzz' || type === 'stars';

    // Generate randomized particles
    const items = Array.from({ length: count }, (_, i) => {
      // Deterministic spread around center
      const angle = (i / count) * Math.PI - Math.PI / 2; // arc upwards
      const distance = isHeadSpawn ? (15 + Math.random() * 25) : (25 + Math.random() * 35);
      const x = Math.cos(angle) * distance;
      const y = -Math.abs(Math.sin(angle) * distance) - (isHeadSpawn ? 15 : 25);
      const delay = Math.random() * 0.18; // 0 to 180ms
      const scale = isHeadSpawn ? (0.8 + Math.random() * 0.4) : (0.75 + Math.random() * 0.5);
      const icon = icons[i % icons.length];

      return {
        id: `${Date.now()}-${i}`,
        icon,
        x,
        y,
        delay,
        scale,
      };
    });

    setParticles(items);

    // Clear existing timer if any
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // 1.2s animation + buffer -> cleanup and unmount
    timerRef.current = setTimeout(() => {
      setParticles([]);
      if (onComplete) onComplete();
    }, 1300);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [burst, type]);

  if (!particles.length) return null;

  // Head spawn: position at the top crown of the kitten's head
  // When sleeping: head is curled at ~39% left, ~46% top
  // When scratching: head is lifted at ~68% left, ~25% top
  // When upright: head is centered at 50% left, ~14% top
  const isHeadSpawn = type === 'zzz' || type === 'stars';
  const isSleeping = behavior === 'sleeping';
  const isHiding = behavior === 'hiding';
  const isScratching = behavior === 'scratching';

  const anchorLeft = isHeadSpawn
    ? (isSleeping ? '39%' : isScratching ? '68%' : '50%')
    : '50%';
  const anchorTop = isHeadSpawn
    ? (isSleeping ? '46%' : isHiding ? '38%' : isScratching ? '25%' : '14%')
    : '48%';

  return (
    <div
      className="absolute pointer-events-none select-none z-20"
      style={{
        left: anchorLeft,
        top: anchorTop,
        transform: 'translate(-50%, -50%)',
      }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle-item select-none text-xl"
          style={{
            '--particle-tx': `${p.x}px`,
            '--particle-ty': `${p.y - 30}px`,
            '--particle-scale': p.scale,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.icon}
        </span>
      ))}
    </div>
  );
}
