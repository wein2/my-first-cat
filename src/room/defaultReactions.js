/**
 * defaultReactions.js - Default contextual reactions for room objects (Phase 2).
 * Used by the Dev page; chapters will pass their own reactions later.
 * 
 * Rules:
 * - food full → eating 2 s then foodBowl 'half'; food empty → meowing + bubble 'food'
 * - water full → drinking + ripples; water empty → meowing + bubble 'water'
 * - litter clean → usingLitter 1.5 s; litter dirty → hesitating + bubble 'litter'
 * - bed → sleeping, bed becomes 'occupied'
 * - scratching post → scratching 2 s
 * - toy → playing 1.5 s (toy 'moving' then 'stationary')
 * - hiding box → hiding (box 'occupied', cat hidden; tap box again to bring out)
 * - leaving point → bed/hiding box set back to 'vacant'
 */

export const defaultReactions = {
  /**
   * Called when kitten arrives at a point.
   */
  onArrive: (pointId, objects, cat, updateObject) => {
    if (!cat) return;

    switch (pointId) {
      case 'foodBowl': {
        const food = objects?.foodBowl;
        if (food === 'full') {
          cat.perform('eating', { ms: 2000, next: 'idle' });
          setTimeout(() => {
            updateObject?.('foodBowl', 'half');
          }, 2000);
        } else if (food === 'half') {
          cat.perform('eating', { ms: 2000, next: 'idle' });
          setTimeout(() => {
            updateObject?.('foodBowl', 'empty');
          }, 2000);
        } else {
          cat.perform('meowing', { ms: 1500, bubble: 'food', next: 'idle' });
        }
        break;
      }

      case 'waterBowl': {
        const water = objects?.waterBowl;
        if (water === 'full') {
          cat.perform('drinking', { ms: 2000, next: 'idle' });
        } else {
          cat.perform('meowing', { ms: 1500, bubble: 'water', next: 'idle' });
        }
        break;
      }

      case 'litterTray': {
        const litter = objects?.litterTray;
        if (litter === 'dirty') {
          cat.perform('hesitating', { ms: 1500, bubble: 'litter', next: 'idle' });
        } else {
          cat.perform('usingLitter', { ms: 1500, next: 'idle' });
        }
        break;
      }

      case 'bed': {
        cat.setBehavior('sleeping');
        updateObject?.('bed', 'occupied');
        break;
      }

      case 'scratchingPost': {
        cat.perform('scratching', { ms: 2000, next: 'idle' });
        break;
      }

      case 'toy': {
        updateObject?.('toy', 'moving');
        cat.perform('playing', { ms: 1500, next: 'idle' });
        setTimeout(() => {
          updateObject?.('toy', 'stationary');
        }, 1500);
        break;
      }

      case 'hidingBox': {
        const box = objects?.hidingBox;
        if (box === 'occupied') {
          // Tap box again to bring cat out
          cat.setBehavior('idle');
          updateObject?.('hidingBox', 'vacant');
        } else {
          // Cat steps in to hide
          cat.setBehavior('hiding');
          updateObject?.('hidingBox', 'occupied');
        }
        break;
      }

      default:
        break;
    }
  },

  /**
   * Called when reactive eat/drink rule triggers and finishes.
   */
  onAutoReact: ({ type, pointId, phase }, cat, updateObject) => {
    if (type === 'eating' && phase === 'finish') {
      updateObject?.('foodBowl', 'half');
    }
  },

  /**
   * Called when walkTo leaves a point.
   */
  onLeavePoint: (pointId, objects, updateObject) => {
    if (pointId === 'bed' && objects?.bed === 'occupied') {
      updateObject?.('bed', 'vacant');
    }
    if (pointId === 'hidingBox' && objects?.hidingBox === 'occupied') {
      updateObject?.('hidingBox', 'vacant');
    }
  },
};
