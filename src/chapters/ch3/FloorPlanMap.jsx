import React from 'react';
import { CH3 } from '../../config/content.js';

export const FLOOR_PLAN_ZONE_IDS = [
  'kitchen', 'diningNook', 'laundry',
  'bedroomNook', 'livingRoom', 'spareBath',
  'underStairs', 'frontDoor', 'speakers',
];

export default function FloorPlanMap({
  placements = {},
  selectedItemId,
  recentlyPlacedZone,
  disabled = false,
  onZoneClick,
}) {
  const getItemInZone = (zoneId) => {
    const entry = Object.entries(placements).find(([, zId]) => zId === zoneId);
    if (!entry) return null;
    return CH3.placeItems.find((it) => it.id === entry[0]) || null;
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      {FLOOR_PLAN_ZONE_IDS.map((zoneId) => {
        const zone = CH3.zones.find((z) => z.id === zoneId);
        if (!zone) return null;
        const placedItem = getItemInZone(zone.id);
        const isPop = recentlyPlacedZone === zone.id;

        let tileStyle = 'border-cocoa/15 bg-white/80 hover:border-cocoa/30';
        if (placedItem) {
          tileStyle = 'border-sage bg-sage/20 shadow-xs';
        } else if (selectedItemId) {
          tileStyle = 'border-dashed border-ginger/80 bg-ginger/10 animate-pulse';
        }

        return (
          <button
            key={zone.id}
            type="button"
            disabled={disabled}
            onClick={() => onZoneClick(zone, placedItem)}
            className={`relative flex flex-col items-center justify-center p-2 rounded-2xl border-2 min-h-[82px] transition-all duration-150 text-center ${tileStyle} active:scale-95`}
            aria-label={`${zone.label}${placedItem ? `: holds ${placedItem.label}` : ''}`}
          >
            {placedItem ? (
              <div
                className={`flex flex-col items-center transition-transform ${
                  isPop ? 'scale-125' : 'scale-100'
                }`}
              >
                <span className="text-2xl mb-0.5">{placedItem.emoji}</span>
                <span className="text-[10px] font-extrabold text-cocoa leading-tight truncate max-w-[90px]">
                  {placedItem.label}
                </span>
                <span className="text-[8px] font-semibold text-cocoa/60 mt-0.5">
                  {zone.label}
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-xl mb-0.5 opacity-80">{zone.emoji}</span>
                <span className="text-[10px] font-bold text-cocoa/80 leading-tight">
                  {zone.label}
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
