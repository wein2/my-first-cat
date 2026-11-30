import React, { useEffect, useRef } from 'react';
import { ROOM_OBJECTS, ROOM_POINTS } from '../config/room.js';
import { useCatController } from '../cat/useCatController.js';
import { play, stop } from '../audio/sfx.js';
import CatActor from '../cat/CatActor.jsx';
import FoodBowl from './objects/FoodBowl.jsx';
import WaterBowl from './objects/WaterBowl.jsx';
import LitterTray from './objects/LitterTray.jsx';
import CatBed from './objects/CatBed.jsx';
import ScratchingPost from './objects/ScratchingPost.jsx';
import Toy from './objects/Toy.jsx';
import HidingBox from './objects/HidingBox.jsx';

/**
 * Room - Fixed-aspect (3:4) room container with wall, floor, rug, interactive
 * SVG objects, and the animated CatActor.
 * 
 * Props:
 * - objects: current object states map
 * - onObjectChange: optional callback (objectId, newState) => void
 * - onObjectTap: optional handler (objectId) => void
 * - onArrive: optional callback (pointId, objects) => void
 * - onAutoReact: optional callback ({ type, pointId, phase }) => void
 * - onLeavePoint: optional callback (pointId) => void
 * - catRef: ref or callback to expose the cat controller instance
 * - catName: kitten name for accessibility
 * - children: overlay elements (dialogs, mini-games)
 * - className: optional classes
 */
export default function Room({
  objects = {},
  initialPoint = 'home',
  initialBehavior = 'idle',
  onObjectChange,
  onObjectTap,
  onArrive,
  onAutoReact,
  onLeavePoint,
  onCatTap,
  catRef,
  catName = 'Mochi',
  children,
  className = '',
  activeObjectId = null,
  objectPositions = {},
  dimmed = false,
  catCone = false,
}) {
  const objectsRef = useRef(objects);
  objectsRef.current = objects;

  // Initialize cat controller
  const cat = useCatController({
    points: ROOM_POINTS,
    initialPoint,
    initialBehavior,
    objects,
    getObjects: () => objectsRef.current,
    onArrive: (pointId, objectsNow) => {
      onArrive?.(pointId, objectsNow, cat, onObjectChange);
    },
    onAutoReact: (info) => {
      onAutoReact?.(info, cat, onObjectChange);
    },
    onLeavePoint: (pointId) => {
      onLeavePoint?.(pointId, objectsRef.current, onObjectChange);
    },
  });

  // Expose cat controller to parent
  useEffect(() => {
    if (catRef) {
      if (typeof catRef === 'function') {
        catRef(cat);
      } else {
        catRef.current = cat;
      }
    }
  }, [cat, catRef]);

  // Behavior-driven SFX loops (eat, drink, scratch); silent for yawning/rolling/unwell/sleeping/annoyed
  useEffect(() => {
    const b = cat.state.behavior;
    if (b === 'eating') {
      play('eat');
      return () => stop('eat');
    }
    if (b === 'drinking') {
      play('drink');
      return () => stop('drink');
    }
    if (b === 'scratching') {
      play('scratch');
      return () => stop('scratch');
    }
    return undefined;
  }, [cat.state.behavior]);

  // Stop any active room SFX loops on unmount
  useEffect(() => () => {
    stop('eat');
    stop('drink');
    stop('scratch');
    stop('purr');
  }, []);

  // Object click handler
  const handleObjectClick = (id) => {
    if (onObjectTap) {
      onObjectTap(id, cat);
    } else {
      // If already at target object and not walking, re-trigger contextual reaction directly
      if (cat.state.at === id && cat.state.behavior !== 'walking') {
        onArrive?.(id, objectsRef.current, cat, onObjectChange);
        return;
      }

      cat.walkTo(id).catch((err) => {
        if (err !== 'cancelled') {
          console.error('Walk error:', err);
        }
      });
    }
  };

  // Render matching SVG component for an object
  const renderObjectComponent = (obj) => {
    const { id } = obj;
    const state = objects[id];

    switch (id) {
      case 'bed':
        return (
          <CatBed
            state={state || 'vacant'}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'scratchingPost':
        return (
          <ScratchingPost
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'hidingBox':
        return (
          <HidingBox
            state={state || 'vacant'}
            catName={catName}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'toy':
        return (
          <Toy
            state={state || 'stationary'}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'foodBowl':
        return (
          <FoodBowl
            state={state || 'empty'}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'waterBowl':
        return (
          <WaterBowl
            state={state || 'empty'}
            rippling={cat.state.at === 'waterBowl' && cat.state.behavior === 'drinking'}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      case 'litterTray':
        return (
          <LitterTray
            state={state || 'clean'}
            onClick={() => handleObjectClick(id)}
            className="w-full"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-3xl border-4 border-cocoa/20 shadow-xl bg-cream select-none isolate ${className}`}
      aria-label="Kitten room"
    >
      {/* 1. ROOM BACKGROUND (Back wall top 45% + Baseboard + Floor bottom 55%) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Wall: Top 45% */}
        <div className="absolute top-0 left-0 right-0 h-[45%] bg-[#FBF8F1] flex flex-col justify-between overflow-hidden">
          {/* Subtle wallpaper tint / vertical stripes */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'repeating-linear-gradient(90deg, #51453D 0, #51453D 1px, transparent 0, transparent 40px)',
            }}
          />

          {/* Wall decor: Secured Window & Picture Frame */}
          <div className="relative w-full h-full flex items-center justify-around px-8 pt-4">
            {/* Window with secured safety screen mesh (CH3 educational motif) */}
            <div
              className="relative w-24 h-28 bg-[#DCECF9] rounded-t-full rounded-b-lg border-4 border-[#8FAF98] shadow-sm flex flex-col overflow-hidden"
              title="Window with secured safety screen"
            >
              {/* Outside sunshine and distant hill */}
              <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#FCE588] opacity-80" />
              <div className="absolute -bottom-4 -left-4 w-28 h-14 rounded-full bg-[#C2E4C8] opacity-70" />

              {/* Safety screen wire mesh grid */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: 'radial-gradient(#51453D 0.75px, transparent 0.75px)',
                  backgroundSize: '4px 4px',
                }}
              />

              {/* Window cross mullion */}
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5 bg-[#8FAF98]" />
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#8FAF98]" />
            </div>

            {/* Picture Frame: Cute cat paw art */}
            <div className="w-16 h-20 bg-white rounded-xl border-3 border-[#CDB9A4] shadow-sm p-1.5 flex flex-col items-center justify-center -mt-2">
              <div className="w-full h-full bg-[#FAF1E6] rounded-lg flex flex-col items-center justify-center">
                <span className="text-xl select-none">🐾</span>
                <span className="text-[8px] font-bold text-cocoa/60 uppercase tracking-tighter">Forever</span>
              </div>
            </div>
          </div>

          {/* Baseboard molding at y = 45% seam */}
          <div className="w-full h-3 bg-[#D8C6B2] border-t-2 border-b-2 border-cocoa/20 relative z-10" />
        </div>

        {/* Floor: Bottom 55% */}
        <div className="absolute top-[45%] left-0 right-0 bottom-0 bg-[#EBDCCB]">
          {/* Subtle wood plank lines */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, #51453D 0, #51453D 1.5px, transparent 0, transparent 48px)',
            }}
          />

          {/* Cozy braided center rug */}
          <div
            className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-[#F3EDE2] border-3 border-dashed border-[#8FAF98]/50 shadow-inner"
            style={{
              top: '18%',
              width: '56%',
              height: '48%',
            }}
          />
        </div>
      </div>

      {/* Dimming overlay when quiet/bed prep is active */}
      {dimmed && (
        <div
          className="absolute inset-0 bg-[#3A2D3C]/25 pointer-events-none transition-opacity duration-500 z-10"
          aria-hidden="true"
        />
      )}

      {/* 2. ROOM OBJECTS (Rendered with % positions and z-index by y) */}
      {ROOM_OBJECTS.map((obj) => {
        const isTarget = activeObjectId === obj.id;
        const posX = objectPositions[obj.id]?.x ?? obj.x;
        const posY = objectPositions[obj.id]?.y ?? obj.y;

        // Render object with z-index matching Math.round(y) for proper depth sorting (§6)
        const objZIndex = Math.round(posY);

        return (
          <div
            key={obj.id}
            data-object-id={obj.id}
            className="absolute flex items-center justify-center"
            style={{
              left: `${posX}%`,
              top: `${posY}%`,
              width: `${obj.w}%`,
              transform: 'translate(-50%, -50%)',
              transition: obj.id === 'toy' ? 'left 300ms ease-out, top 300ms ease-out' : undefined,
              zIndex: objZIndex,
            }}
          >
            {/* Gentle pulsing glow/ring for current mission target (none under reduced motion) */}
            {isTarget && (
              <div
                className="absolute -inset-2.5 rounded-full pointer-events-none border-2 border-ginger/80 shadow-[0_0_12px_rgba(233,174,114,0.6)] hidden motion-safe:block motion-safe:animate-pulse z-0"
                aria-hidden="true"
              />
            )}
            {renderObjectComponent(obj)}
          </div>
        );
      })}

      {/* 3. CAT ACTOR */}
      <CatActor cat={cat} catName={catName} onCatTap={onCatTap} cone={catCone} />

      {/* 4. OVERLAYS / CHILDREN */}
      {children && (
        <div className="absolute inset-0 z-40 pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
}
