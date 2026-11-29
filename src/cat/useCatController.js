import { useState, useRef, useEffect, useCallback } from 'react';
import { ROOM_POINTS } from '../config/room.js';
import { play, stop } from '../audio/sfx.js';

/**
 * useCatController - The kitten's brain (§4).
 * 
 * Manages behavior state machine, continuous coordinates, facing flip,
 * runId cancellation, rapid-tap annoyance, and reactive eat/drink effects.
 * 
 * Props:
 * - points: { [pointId]: { x, y, facing } } (default ROOM_POINTS)
 * - objects: current objects state map (for reactive effects)
 * - getObjects: () => latest objects state (read via ref, never stale)
 * - onArrive: (pointId, objectsNow) => void
 * - onAutoReact: ({ type: 'eating'|'drinking', pointId, phase: 'start'|'finish' }) => void
 * - onLeavePoint: (pointId) => void
 */
export function useCatController({
  points = ROOM_POINTS,
  initialPoint = 'home',
  initialBehavior = 'idle',
  objects,
  getObjects,
  onArrive,
  onAutoReact,
  onLeavePoint,
} = {}) {
  // Initial spawn point and behavior (supports custom initialPoint & initialBehavior)
  const spawnPoint = points[initialPoint] || points.home || { x: 50, y: 68, facing: 'right' };

  const [state, setState] = useState({
    behavior: initialBehavior,
    x: spawnPoint.x,
    y: spawnPoint.y,
    facing: spawnPoint.facing || 'right',
    bubble: null,
    at: initialPoint,
    transitionMs: 0,
    heartBurst: 0,
  });

  // Reference hooks to prevent stale closures without re-triggering effects
  const runIdRef = useRef(0);
  const timerRef = useRef(null);
  const tapTimerRef = useRef(null);
  const walkPromiseRef = useRef(null);
  const currentPosRef = useRef({
    startX: spawnPoint.x,
    startY: spawnPoint.y,
    targetX: spawnPoint.x,
    targetY: spawnPoint.y,
    startTime: Date.now(),
    duration: 0,
    isWalking: false,
  });

  const recentTapsRef = useRef([]);
  const ignoreTapsUntilRef = useRef(0);
  const lastTapTimeRef = useRef(0);
  const pendingGentleRef = useRef(false);
  const pendingGentleTimerRef = useRef(null);
  const prevObjectsRef = useRef(objects || (getObjects ? getObjects() : {}));

  const getObjectsRef = useRef(getObjects);
  const onArriveRef = useRef(onArrive);
  const onAutoReactRef = useRef(onAutoReact);
  const onLeavePointRef = useRef(onLeavePoint);

  getObjectsRef.current = getObjects;
  onArriveRef.current = onArrive;
  onAutoReactRef.current = onAutoReact;
  onLeavePointRef.current = onLeavePoint;

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      if (pendingGentleTimerRef.current) clearTimeout(pendingGentleTimerRef.current);
      if (walkPromiseRef.current) {
        walkPromiseRef.current.reject('unmounted');
        walkPromiseRef.current = null;
      }
    };
  }, []);

  /**
   * Helper: Calculate continuous position mid-flight without snapping.
   */
  const getInterpolatedPosition = useCallback(() => {
    const pos = currentPosRef.current;
    if (!pos.isWalking || pos.duration <= 0) {
      return { x: state.x, y: state.y };
    }
    const elapsed = Date.now() - pos.startTime;
    const progress = Math.min(1, Math.max(0, elapsed / pos.duration));
    return {
      x: pos.startX + (pos.targetX - pos.startX) * progress,
      y: pos.startY + (pos.targetY - pos.startY) * progress,
    };
  }, [state.x, state.y]);

  /**
   * walkTo - Sends kitten walking to target point.
   * Resolves on arrival; rejects with 'cancelled' if interrupted.
   */
  const walkTo = useCallback((pointId) => {
    const target = points[pointId];
    if (!target) {
      return Promise.reject(new Error(`Unknown point: ${pointId}`));
    }

    // Cancel obsolete timers and prior walk promise
    const thisRunId = ++runIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
    if (pendingGentleTimerRef.current) {
      clearTimeout(pendingGentleTimerRef.current);
      pendingGentleTimerRef.current = null;
    }
    pendingGentleRef.current = false;

    if (walkPromiseRef.current) {
      walkPromiseRef.current.reject('cancelled');
      walkPromiseRef.current = null;
    }

    // Interpolate current position if interrupted mid-walk
    const current = getInterpolatedPosition();

    // Leaving a point: notify handler (resets bed/box to vacant)
    if (state.at) {
      onLeavePointRef.current?.(state.at);
    }

    // Facing logic during walk: target.x < current.x → 'left', else 'right'
    const walkFacing = target.x < current.x ? 'left' : (target.x > current.x ? 'right' : state.facing);
    const distance = Math.hypot(target.x - current.x, target.y - current.y);
    const duration = Math.min(1600, Math.max(400, Math.round(distance * 25)));

    // Track movement interpolation
    currentPosRef.current = {
      startX: current.x,
      startY: current.y,
      targetX: target.x,
      targetY: target.y,
      startTime: Date.now(),
      duration,
      isWalking: true,
    };

    // Update state to walking towards target
    setState((prev) => ({
      ...prev,
      behavior: 'walking',
      x: target.x,
      y: target.y,
      facing: walkFacing,
      bubble: null,
      at: null,
      transitionMs: duration,
    }));

    return new Promise((resolve, reject) => {
      walkPromiseRef.current = { resolve, reject };

      timerRef.current = setTimeout(() => {
        if (runIdRef.current === thisRunId) {
          walkPromiseRef.current = null;
          currentPosRef.current.isWalking = false;

          // Arrival state: facing turns to target point facing
          const arrivalFacing = target.facing || walkFacing;

          setState((prev) => ({
            ...prev,
            behavior: 'idle',
            facing: arrivalFacing,
            at: pointId,
            transitionMs: 0,
          }));

          const objectsNow = getObjectsRef.current ? getObjectsRef.current() : (objects || {});
          onArriveRef.current?.(pointId, objectsNow);
          resolve(pointId);
        }
      }, duration);
    });
  }, [points, getInterpolatedPosition, state.at, state.facing, objects]);

  /**
   * perform - Temporary behavior for ms milliseconds, then transition to next.
   */
  const perform = useCallback((behavior, { ms = 1000, next = 'idle', bubble } = {}) => {
    const thisRunId = ++runIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (walkPromiseRef.current) {
      walkPromiseRef.current.reject('cancelled');
      walkPromiseRef.current = null;
    }
    currentPosRef.current.isWalking = false;

    setState((prev) => ({
      ...prev,
      behavior,
      bubble: bubble !== undefined ? bubble : prev.bubble,
      transitionMs: 0,
    }));

    timerRef.current = setTimeout(() => {
      if (runIdRef.current === thisRunId) {
        setState((prev) => ({
          ...prev,
          behavior: next,
          bubble: null,
        }));
      }
    }, ms);
  }, []);

  /**
   * setBehavior - Persistent behavior until changed (e.g. 'sleeping', 'hiding').
   */
  const setBehavior = useCallback((behavior) => {
    ++runIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (walkPromiseRef.current) {
      walkPromiseRef.current.reject('cancelled');
      walkPromiseRef.current = null;
    }
    currentPosRef.current.isWalking = false;

    setState((prev) => ({
      ...prev,
      behavior,
      transitionMs: 0,
    }));
  }, []);

  /**
   * setBubble - Sets or clears thought bubble icon.
   */
  const setBubble = useCallback((icon) => {
    setState((prev) => ({
      ...prev,
      bubble: icon,
    }));
  }, []);

  /**
   * tap - Player taps the kitten.
   * Handles sleeping, hiding, rapid-tap annoyance, quick taps, and gentle petting sequence.
   */
  const tap = useCallback(() => {
    const now = Date.now();

    // Rule 3: tap() while walking does nothing and returns 'walking'
    if (state.behavior === 'walking') {
      return 'walking';
    }

    // Ignore taps after annoyance
    if (now < ignoreTapsUntilRef.current) {
      lastTapTimeRef.current = now;
      return 'annoyed';
    }

    // Sleeping kitten stays asleep with 'zzz' bubble
    if (state.behavior === 'sleeping') {
      lastTapTimeRef.current = now;
      pendingGentleRef.current = false;
      if (pendingGentleTimerRef.current) {
        clearTimeout(pendingGentleTimerRef.current);
        pendingGentleTimerRef.current = null;
      }
      setBubble('zzz');
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      tapTimerRef.current = setTimeout(() => {
        setBubble(null);
      }, 1500);
      return 'sleeping';
    }

    // Hiding kitten stays hiding
    if (state.behavior === 'hiding') {
      lastTapTimeRef.current = now;
      pendingGentleRef.current = false;
      if (pendingGentleTimerRef.current) {
        clearTimeout(pendingGentleTimerRef.current);
        pendingGentleTimerRef.current = null;
      }
      return 'hiding';
    }

    // Compute interval = now - lastTapTime, THEN update lastTapTime
    const interval = lastTapTimeRef.current > 0 ? (now - lastTapTimeRef.current) : 10000;
    lastTapTimeRef.current = now;

    // Rapid-tap detection: track timestamps within last 2000 ms
    const recent = recentTapsRef.current.filter((t) => now - t < 2000);
    recent.push(now);
    recentTapsRef.current = recent;

    // ≥ 4 taps in 2s → annoyed, flick tail, step ~8% away, bubble 'space', ignore for 1.5s
    if (recent.length >= 4) {
      recentTapsRef.current = [];
      ignoreTapsUntilRef.current = now + 1500;
      pendingGentleRef.current = false;
      if (pendingGentleTimerRef.current) {
        clearTimeout(pendingGentleTimerRef.current);
        pendingGentleTimerRef.current = null;
      }

      const thisRunId = ++runIdRef.current;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      stop('meow');
      stop('purr');

      // Step ~8% away, clamped within room boundaries
      const stepDelta = state.facing === 'left' ? 8 : -8;
      const newX = Math.min(88, Math.max(12, state.x + stepDelta));

      setState((prev) => ({
        ...prev,
        behavior: 'annoyed',
        bubble: 'space',
        heartBurst: 0,
        x: newX,
        transitionMs: 400,
      }));

      timerRef.current = setTimeout(() => {
        if (runIdRef.current === thisRunId) {
          setState((prev) => ({
            ...prev,
            behavior: 'idle',
            bubble: null,
            transitionMs: 0,
          }));
        }
      }, 1200);

      return 'annoyed';
    }

    // If another tap arrives while pendingGentle is active → cancel that reward (remove hearts/bubble), show the neutral quick reaction.
    if (pendingGentleRef.current) {
      pendingGentleRef.current = false;
      if (pendingGentleTimerRef.current) {
        clearTimeout(pendingGentleTimerRef.current);
        pendingGentleTimerRef.current = null;
      }

      const thisRunId = ++runIdRef.current;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      stop('meow');
      stop('purr');

      setState((prev) => ({
        ...prev,
        behavior: 'nudging',
        bubble: null,
        heartBurst: 0,
        transitionMs: 0,
      }));

      tapTimerRef.current = setTimeout(() => {
        if (runIdRef.current === thisRunId) {
          setState((prev) => ({
            ...prev,
            behavior: 'idle',
            bubble: null,
            transitionMs: 0,
          }));
        }
      }, 300);

      return 'quick';
    }

    // interval < 600 ms → quick: no hearts.
    if (interval < 600) {
      const thisRunId = ++runIdRef.current;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      stop('meow');
      stop('purr');

      setState((prev) => ({
        ...prev,
        behavior: 'nudging',
        bubble: null,
        heartBurst: 0,
        transitionMs: 0,
      }));

      tapTimerRef.current = setTimeout(() => {
        if (runIdRef.current === thisRunId) {
          setState((prev) => ({
            ...prev,
            behavior: 'idle',
            bubble: null,
            transitionMs: 0,
          }));
        }
      }, 300);

      return 'quick';
    }

    // interval ≥ 600 ms → gentle: show nudge → happy + hearts immediately (no delay). Remember this tap as "pendingGentle" for 400 ms.
    pendingGentleRef.current = true;
    if (pendingGentleTimerRef.current) {
      clearTimeout(pendingGentleTimerRef.current);
    }
    pendingGentleTimerRef.current = setTimeout(() => {
      pendingGentleRef.current = false;
      pendingGentleTimerRef.current = null;
    }, 400);

    const thisRunId = ++runIdRef.current;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);

    play('meow');

    // Show nudge immediately with hearts bubble and heart particles right away (no delay)
    setState((prev) => ({
      ...prev,
      behavior: 'nudging',
      bubble: 'hearts',
      heartBurst: (prev.heartBurst || 0) + 1,
      transitionMs: 0,
    }));

    // Transition from nudge (400ms) to happy (800ms) → idle
    tapTimerRef.current = setTimeout(() => {
      if (runIdRef.current === thisRunId) {
        setState((prev) => ({
          ...prev,
          behavior: 'happy',
          bubble: 'hearts',
          transitionMs: 0,
        }));

        tapTimerRef.current = setTimeout(() => {
          if (runIdRef.current === thisRunId) {
            setState((prev) => ({
              ...prev,
              behavior: 'idle',
              bubble: null,
              transitionMs: 0,
            }));
          }
        }, 800);
      }
    }, 400);

    return 'happy';
  }, [state.behavior, state.facing, state.x, setBubble]);

  /**
   * cancel - Cancels movement, timers, and returns to idle.
   */
  const cancel = useCallback(() => {
    ++runIdRef.current;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
    if (pendingGentleTimerRef.current) {
      clearTimeout(pendingGentleTimerRef.current);
      pendingGentleTimerRef.current = null;
    }
    pendingGentleRef.current = false;
    if (walkPromiseRef.current) {
      walkPromiseRef.current.reject('cancelled');
      walkPromiseRef.current = null;
    }
    currentPosRef.current.isWalking = false;

    setState((prev) => ({
      ...prev,
      behavior: 'idle',
      bubble: null,
      transitionMs: 0,
    }));
  }, []);

  /**
   * Rule 1 & 2: Reactive eat/drink effect.
   * Trigger ONLY when the bowl transitions to 'full' (track previous value in a ref)
   * while the cat is already at that point.
   */
  useEffect(() => {
    const currentObjects = objects || (getObjectsRef.current ? getObjectsRef.current() : null);
    if (!currentObjects) return;

    const prev = prevObjectsRef.current;

    // Reactive food bowl fill:
    if (
      state.at === 'foodBowl' &&
      currentObjects.foodBowl === 'full' &&
      prev.foodBowl &&
      prev.foodBowl !== 'full'
    ) {
      onAutoReactRef.current?.({ type: 'eating', pointId: 'foodBowl', phase: 'start' });
      perform('eating', { ms: 2000, next: 'idle' });
      setTimeout(() => {
        onAutoReactRef.current?.({ type: 'eating', pointId: 'foodBowl', phase: 'finish' });
      }, 2000);
    }

    // Reactive water bowl fill:
    if (
      state.at === 'waterBowl' &&
      currentObjects.waterBowl === 'full' &&
      prev.waterBowl &&
      prev.waterBowl !== 'full'
    ) {
      onAutoReactRef.current?.({ type: 'drinking', pointId: 'waterBowl', phase: 'start' });
      perform('drinking', { ms: 2000, next: 'idle' });
      setTimeout(() => {
        onAutoReactRef.current?.({ type: 'drinking', pointId: 'waterBowl', phase: 'finish' });
      }, 2000);
    }

    // Update prevObjectsRef
    prevObjectsRef.current = { ...currentObjects };
  }, [objects, state.at, perform]);

  return {
    state,
    walkTo,
    perform,
    setBehavior,
    setBubble,
    tap,
    cancel,
  };
}
