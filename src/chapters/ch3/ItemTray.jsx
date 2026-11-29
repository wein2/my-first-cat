import React from 'react';
import { CH3 } from '../../config/content.js';

export default function ItemTray({
  placements = {},
  selectedItemId,
  disabled = false,
  onSelectItem,
}) {
  const unplacedItems = CH3.placeItems.filter((item) => !placements[item.id]);

  return (
    <div className="bg-cream/90 backdrop-blur-xs border-2 border-cocoa/15 rounded-2xl p-2.5 space-y-1.5 shadow-sm">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-cocoa/60 px-1">
        Item Tray ({unplacedItems.length} left)
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {CH3.placeItems.map((item) => {
          const isPlaced = Boolean(placements[item.id]);
          const isSelected = selectedItemId === item.id;
          if (isPlaced) return null;

          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectItem(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 min-h-[58px] transition-all text-center ${
                isSelected
                  ? 'border-ginger bg-ginger/30 shadow-xs scale-105'
                  : 'border-cocoa/15 bg-white/90 hover:border-cocoa/30'
              }`}
            >
              <span className="text-xl">{item.emoji}</span>
              <span className="text-[9px] font-extrabold text-cocoa leading-tight truncate max-w-[65px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
