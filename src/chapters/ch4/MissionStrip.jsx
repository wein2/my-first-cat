import React from 'react';
import { CH4 } from '../../config/content.js';

/**
 * MissionStrip - Top horizontal strip of 5 mission chips for Chapter 4.
 * 
 * Props:
 * - daily: state.daily map ({ feeding, water, litter, play, rest })
 * - currentMission: current active mission id ('feeding' | 'water' | 'litter' | 'play' | 'rest' | 'allDone')
 */
export default function MissionStrip({
  daily = {},
  currentMission,
}) {
  const missions = CH4.missions || [];

  return (
    <nav
      aria-label="Daily missions"
      className="w-full flex items-center justify-between gap-1.5 overflow-x-auto py-1.5 px-0.5 select-none no-scrollbar"
    >
      {missions.map((mission) => {
        const isDone = Boolean(daily[mission.id]);
        const isCurrent = mission.id === currentMission;

        let chipStyle = 'bg-white/60 border-cocoa/15 text-cocoa/60';
        if (isDone) {
          chipStyle = 'bg-sage/20 border-sage/40 text-cocoa font-bold';
        } else if (isCurrent) {
          chipStyle = 'bg-ginger/20 border-ginger text-cocoa font-extrabold shadow-xs ring-2 ring-ginger/30';
        }

        return (
          <div
            key={mission.id}
            className={`flex-1 min-w-[62px] max-w-[78px] flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border-2 transition-all duration-200 text-center ${chipStyle}`}
          >
            <div className="flex items-center gap-0.5 text-xs sm:text-sm">
              <span>{mission.emoji}</span>
              {isDone && (
                <span
                  className="text-sage font-extrabold text-[11px]"
                  title="Completed"
                  aria-label="Completed"
                >
                  ✓
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight truncate w-full mt-0.5">
              {mission.label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
