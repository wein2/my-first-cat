import React, { useState, useEffect } from 'react';
import Kitten from './Kitten.jsx';
import ThoughtBubble from './ThoughtBubble.jsx';
import Particles from '../components/ui/Particles.jsx';

/**
 * CatActor - Visual representation and movement wrapper for the kitten.
 * 
 * Rules (§4 & §5):
 * - Outer div absolutely positioned with CSS transition for linear movement
 * - Inner div handles horizontal facing flip
 * - Innermost is Kitten sprite
 * - Sized relative to the room (about 24% of room width)
 * - Thought bubble floats above head
 * - Particles spawn for happy (hearts) and sleeping (zzz)
 * - Tapping calls cat.tap()
 * - Hidden when cat is hiding in HidingBox
 * 
 * Props:
 * - cat: the controller object from useCatController
 * - className: optional classes
 */
export default function CatActor({
  cat,
  catName,
  onCatTap,
  cone = false,
  className = '',
}) {
  const { state, tap } = cat;
  const isHiding = state.behavior === 'hiding';
  const isSleeping = state.behavior === 'sleeping';
  const displayName = catName && catName.trim() ? catName.trim() : 'your kitten';
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      (typeof document !== 'undefined' && Boolean(document.querySelector('.reduce-motion'))));

  const handleTap = (e) => {
    e?.stopPropagation?.();
    const res = tap();
    if (res === 'quick' || res === 'annoyed') {
      setParticleType(null);
    }
    onCatTap?.(res, cat);
  };

  // Burst counter to trigger fresh particle emissions
  const [particleBurst, setParticleBurst] = useState(0);
  const [particleType, setParticleType] = useState(null);

  // Gentle tap heart particles: triggered ONLY via state.heartBurst from useCatController
  useEffect(() => {
    if (state.heartBurst > 0) {
      setParticleType('hearts');
      setParticleBurst((prev) => prev + 1);
    } else {
      setParticleType((prev) => (prev === 'hearts' ? null : prev));
    }
  }, [state.heartBurst]);

  // Behavior-based particles & immediate cancellations:
  // - Sleeping: spawn 'zzz'
  // - Annoyed: immediately remove any active particles (including hearts)
  // - Waking from sleeping: remove 'zzz'
  useEffect(() => {
    if (state.behavior === 'sleeping') {
      setParticleType('zzz');
      setParticleBurst((prev) => prev + 1);
    } else if (state.behavior === 'annoyed') {
      setParticleType(null);
    } else {
      setParticleType((prev) => (prev === 'zzz' ? null : prev));
    }
  }, [state.behavior]);

  return (
    <div
      data-testid="cat-actor"
      onClick={handleTap}
      className={`absolute select-none pointer-events-none flex flex-col items-center justify-center transition-opacity duration-200 ${
        isHiding ? 'opacity-0' : 'opacity-100'
      } ${className}`}
      style={{
        left: `${state.x}%`,
        top: `${state.y}%`,
        width: '24%',
        aspectRatio: '1 / 1',
        transform: 'translate(-50%, -85%)',
        transition: state.transitionMs > 0 && !prefersReducedMotion
          ? `left ${state.transitionMs}ms linear, top ${state.transitionMs}ms linear`
          : 'none',
        zIndex: (state.behavior === 'sleeping' && (state.at === 'bed' || Math.abs(state.y - 52) < 4))
          ? 55
          : Math.round(state.y),
      }}
      aria-label={`Pet ${displayName}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
    >
      {/* Floating Thought Bubble above the head */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-30">
        <ThoughtBubble bubble={state.bubble} />
      </div>

      {/* Facing flip wrapper: scaleX(-1) for left, scaleX(1) for right */}
      <div
        className="w-full h-full flex items-center justify-center transition-transform duration-150 pointer-events-none"
        style={{
          transform: state.facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <Kitten
          behavior={state.behavior}
          cone={cone}
          size="100%"
          className="w-full h-full cat-actor-kitten pointer-events-none [&>g]:pointer-events-auto cursor-pointer"
          onClick={handleTap}
        />
      </div>

      {/* Floating particles overlay */}
      {particleType && (
        <Particles
          key={`${particleType}-${particleBurst}`}
          type={particleType}
          burst={isSleeping ? 3 : 5}
          behavior={state.behavior}
          onComplete={() => setParticleType(null)}
        />
      )}
    </div>
  );
}
