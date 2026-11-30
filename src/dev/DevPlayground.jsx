import React, { useState, useRef, useEffect } from 'react';
import Kitten from '../cat/Kitten.jsx';
import ThoughtBubble from '../cat/ThoughtBubble.jsx';
import Particles from '../components/ui/Particles.jsx';
import Room from '../room/Room.jsx';
import { defaultReactions } from '../room/defaultReactions.js';
import { play } from '../audio/sfx.js';
import { CH4 } from '../config/content.js';

const BEHAVIORS = [
  'idle',
  'walking',
  'nudging',
  'happy',
  'meowing',
  'eating',
  'drinking',
  'sleeping',
  'playing',
  'scratching',
  'usingLitter',
  'hesitating',
  'hiding',
  'annoyed',
  'yawning',
  'unwell',
  'rolling',
  'presenting',
];

export default function DevPlayground() {
  const searchParams =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

  const initialTab = searchParams?.get('tab') || 'room';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [reducedMotion, setReducedMotion] = useState(false);

  return (
    <div
      className={`min-h-screen bg-cream text-cocoa p-4 max-w-md mx-auto flex flex-col font-sans select-none ${
        reducedMotion ? 'reduce-motion' : ''
      }`}
    >
      {/* Top Header & Navigation Tabs */}
      <header className="mb-3 border-b border-cocoa/15 pb-2.5">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-xl font-extrabold text-cocoa flex items-center gap-1.5">
              <span>🐱</span> Dev Playground
            </h1>
            <p className="text-xs text-cocoa/70">
              Interactive Test Suite (<code className="bg-cocoa/10 px-1 rounded">?dev=1</code>)
            </p>
          </div>

          {/* Reduced Motion Toggle */}
          <button
            type="button"
            onClick={() => setReducedMotion((r) => !r)}
            className={`px-2.5 py-1.5 rounded-xl font-bold text-xs border border-cocoa/10 transition flex items-center gap-1 ${
              reducedMotion ? 'bg-pink/40 text-cocoa' : 'bg-cocoa/10 hover:bg-cocoa/15'
            }`}
            title="Toggle reduced motion"
          >
            <span>{reducedMotion ? '⏹️' : '▶️'} Motion:</span>
            <span>{reducedMotion ? 'Off' : 'On'}</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-cocoa/10 rounded-2xl text-xs font-extrabold">
          <button
            type="button"
            onClick={() => setActiveTab('room')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'room'
                ? 'bg-white text-cocoa shadow-sm'
                : 'text-cocoa/70 hover:text-cocoa'
            }`}
          >
            <span>🏠</span>
            <span>Room & Controller (P2)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sprite')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'sprite'
                ? 'bg-white text-cocoa shadow-sm'
                : 'text-cocoa/70 hover:text-cocoa'
            }`}
          >
            <span>✨</span>
            <span>Kitten Sprite (P1)</span>
          </button>
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="flex-1 overflow-y-auto pb-6">
        {activeTab === 'room' ? (
          <RoomTab />
        ) : (
          <SpriteTab reducedMotion={reducedMotion} />
        )}
      </main>
    </div>
  );
}

/**
 * RoomTab - Phase 2 testing environment with 3:4 Room, live cat controller,
 * object state toggles, and automated action triggers.
 */
function RoomTab() {
  const catRef = useRef(null);

  const [objects, setObjects] = useState({
    foodBowl: 'empty',
    waterBowl: 'empty',
    litterTray: 'clean',
    bed: 'vacant',
    toy: 'stationary',
    hidingBox: 'vacant',
  });

  const [catStatus, setCatStatus] = useState({
    behavior: 'idle',
    at: 'home',
    facing: 'right',
    bubble: null,
    x: 50,
    y: 68,
  });

  // Keep live inspector updated
  useEffect(() => {
    const timer = setInterval(() => {
      if (catRef.current) {
        const s = catRef.current.state;
        setCatStatus({
          behavior: s.behavior,
          at: s.at || 'walking',
          facing: s.facing,
          bubble: s.bubble || 'none',
          x: Math.round(s.x),
          y: Math.round(s.y),
        });
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const updateObject = (id, newState) => {
    setObjects((prev) => ({ ...prev, [id]: newState }));
  };

  // Test: Rapid tap kitten 6x fast
  const handleRapidTapKitten = () => {
    if (!catRef.current) return;
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        catRef.current?.tap();
      }, i * 70);
    }
  };

  // Test: Rapid tap 5 different objects in under 2 seconds
  const handleRapidTap5Objects = () => {
    if (!catRef.current) return;
    const items = ['foodBowl', 'bed', 'litterTray', 'scratchingPost', 'toy'];
    items.forEach((id, idx) => {
      setTimeout(() => {
        catRef.current?.walkTo(id).catch((err) => {
          if (err !== 'cancelled') console.error('Rapid walk err:', err);
        });
      }, idx * 250); // 5 taps within 1.0 second
    });
  };

  return (
    <div className="space-y-4">
      {/* 1. Live 3:4 Interactive Room */}
      <div className="relative">
        <Room
          objects={objects}
          onObjectChange={updateObject}
          onArrive={(pointId, objsNow, cat, updateObj) => {
            defaultReactions.onArrive(pointId, objsNow, cat, updateObj || updateObject);
          }}
          onAutoReact={(info, cat, updateObj) => {
            defaultReactions.onAutoReact(info, cat, updateObj || updateObject);
          }}
          onLeavePoint={(pointId, objsNow, updateObj) => {
            defaultReactions.onLeavePoint(pointId, objsNow, updateObj || updateObject);
          }}
          catRef={catRef}
          catName="Mochi"
        />
      </div>

      {/* 2. Live Cat Controller State Inspector */}
      <div className="bg-white/90 rounded-2xl border-2 border-cocoa/15 p-3 shadow-sm text-xs">
        <div className="flex items-center justify-between border-b border-cocoa/10 pb-1.5 mb-2">
          <span className="font-extrabold uppercase tracking-wider text-cocoa/60 text-[10px]">
            Live Cat State
          </span>
          <span className="px-2 py-0.5 rounded-full font-bold bg-sage/30 text-cocoa capitalize">
            {catStatus.behavior}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-cocoa/80">
          <div>
            <span className="text-cocoa/50 block text-[10px]">At Point</span>
            <strong className="font-bold capitalize">{catStatus.at}</strong>
          </div>
          <div>
            <span className="text-cocoa/50 block text-[10px]">Facing</span>
            <strong className="font-bold capitalize">{catStatus.facing}</strong>
          </div>
          <div>
            <span className="text-cocoa/50 block text-[10px]">Bubble</span>
            <strong className="font-bold capitalize">{catStatus.bubble}</strong>
          </div>
        </div>
      </div>

      {/* 3. Object State Toggles */}
      <div className="bg-white/90 rounded-2xl border-2 border-cocoa/15 p-3.5 shadow-sm space-y-3 text-xs">
        <h2 className="font-extrabold uppercase tracking-wider text-cocoa/60 text-[10px]">
          Room Object Toggles
        </h2>

        {/* Food Bowl */}
        <div className="flex items-center justify-between gap-2 border-b border-cocoa/10 pb-2">
          <span className="font-bold text-cocoa flex items-center gap-1">
            <span>🥣</span> Food: <strong className="capitalize">{objects.foodBowl}</strong>
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateObject('foodBowl', 'full')}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                objects.foodBowl === 'full'
                  ? 'bg-sage text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Fill food
            </button>
            <button
              type="button"
              onClick={() => updateObject('foodBowl', 'half')}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                objects.foodBowl === 'half'
                  ? 'bg-ginger text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Half
            </button>
            <button
              type="button"
              onClick={() => updateObject('foodBowl', 'empty')}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                objects.foodBowl === 'empty'
                  ? 'bg-cocoa text-cream'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Empty
            </button>
          </div>
        </div>

        {/* Water Bowl */}
        <div className="flex items-center justify-between gap-2 border-b border-cocoa/10 pb-2">
          <span className="font-bold text-cocoa flex items-center gap-1">
            <span>💧</span> Water: <strong className="capitalize">{objects.waterBowl}</strong>
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateObject('waterBowl', 'full')}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                objects.waterBowl === 'full'
                  ? 'bg-sky text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Fill water
            </button>
            <button
              type="button"
              onClick={() => updateObject('waterBowl', 'empty')}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                objects.waterBowl === 'empty'
                  ? 'bg-cocoa text-cream'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Empty
            </button>
          </div>
        </div>

        {/* Litter Tray */}
        <div className="flex items-center justify-between gap-2 border-b border-cocoa/10 pb-2">
          <span className="font-bold text-cocoa flex items-center gap-1">
            <span>🧺</span> Litter: <strong className="capitalize">{objects.litterTray}</strong>
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateObject('litterTray', 'clean')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                objects.litterTray === 'clean'
                  ? 'bg-sage text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Clean
            </button>
            <button
              type="button"
              onClick={() => updateObject('litterTray', 'partial')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                objects.litterTray === 'partial'
                  ? 'bg-ginger text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Partial
            </button>
            <button
              type="button"
              onClick={() => updateObject('litterTray', 'dirty')}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                objects.litterTray === 'dirty'
                  ? 'bg-pink text-cocoa border border-cocoa/30'
                  : 'bg-cocoa/10 hover:bg-cocoa/15'
              }`}
            >
              Dirty
            </button>
          </div>
        </div>

        {/* Bed, Toy, Box Toggles */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={() =>
              updateObject('bed', objects.bed === 'vacant' ? 'occupied' : 'vacant')
            }
            className="p-2 rounded-xl bg-cocoa/10 hover:bg-cocoa/15 text-left font-bold transition"
          >
            <span className="text-[10px] text-cocoa/60 block">Bed</span>
            <span className="capitalize">{objects.bed}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              updateObject('toy', objects.toy === 'stationary' ? 'moving' : 'stationary')
            }
            className="p-2 rounded-xl bg-cocoa/10 hover:bg-cocoa/15 text-left font-bold transition"
          >
            <span className="text-[10px] text-cocoa/60 block">Toy</span>
            <span className="capitalize">{objects.toy}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              updateObject('hidingBox', objects.hidingBox === 'vacant' ? 'occupied' : 'vacant')
            }
            className="p-2 rounded-xl bg-cocoa/10 hover:bg-cocoa/15 text-left font-bold transition"
          >
            <span className="text-[10px] text-cocoa/60 block">Hiding Box</span>
            <span className="capitalize">{objects.hidingBox}</span>
          </button>
        </div>
      </div>

      {/* 4. Automated Tests & Quick Actions */}
      <div className="bg-white/90 rounded-2xl border-2 border-cocoa/15 p-3.5 shadow-sm space-y-2 text-xs">
        <h2 className="font-extrabold uppercase tracking-wider text-cocoa/60 text-[10px]">
          Automated Test Helpers
        </h2>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => catRef.current?.tap()}
            className="p-2.5 rounded-xl bg-pink/20 hover:bg-pink/35 border border-pink/30 font-bold transition text-center"
          >
            💕 Gentle Tap (Pet)
          </button>

          <button
            type="button"
            onClick={handleRapidTapKitten}
            className="p-2.5 rounded-xl bg-ginger/25 hover:bg-ginger/40 border border-ginger/35 font-bold transition text-center"
          >
            😾 Rapid Tap (6×)
          </button>

          <button
            type="button"
            onClick={handleRapidTap5Objects}
            className="p-2.5 rounded-xl bg-sky/25 hover:bg-sky/40 border border-sky/35 font-bold transition text-center"
          >
            ⚡ 5 Taps in &lt;2s
          </button>

          <button
            type="button"
            onClick={() => {
              catRef.current?.walkTo('home').catch(() => {});
              setObjects({
                foodBowl: 'empty',
                waterBowl: 'empty',
                litterTray: 'clean',
                bed: 'vacant',
                toy: 'stationary',
                hidingBox: 'vacant',
              });
            }}
            className="p-2.5 rounded-xl bg-sage/25 hover:bg-sage/40 border border-sage/35 font-bold transition text-center"
          >
            🔄 Reset Room
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * SpriteTab - Preserved Phase 1 Kitten visual testing playground.
 */
function SpriteTab({ reducedMotion }) {
  const searchParams =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

  const paramBehavior = searchParams?.get('behavior');
  const validParamBehavior =
    paramBehavior && BEHAVIORS.includes(paramBehavior) ? paramBehavior : null;

  const paramFacing = searchParams?.get('facing');
  const paramBubble = searchParams?.get('bubble');
  const paramParticles = searchParams?.get('particles');

  const [behavior, setBehavior] = useState(validParamBehavior || 'idle');
  const [facing, setFacing] = useState(paramFacing === 'left' ? 'left' : 'right');
  const [bubble, setBubble] = useState(paramBubble || null);
  const [particleType, setParticleType] = useState(paramParticles || null);
  const [particleBurst, setParticleBurst] = useState(paramParticles ? 1 : 0);
  const [size, setSize] = useState(160);
  const [cone, setCone] = useState(searchParams?.get('cone') === '1');

  const triggerParticles = (type) => {
    setParticleType(type);
    setParticleBurst((prev) => prev + 1);
  };

  const bubbleKeys = Object.keys(CH4.bubbles);

  const handleSpriteTap = () => {
    play('meow');
    setBehavior('nudging');
    setParticleType('hearts');
    setParticleBurst((prev) => prev + 1);
    setTimeout(() => {
      setBehavior('happy');
    }, 450);
  };

  return (
    <div className="space-y-3.5">
      {/* Main Stage Card */}
      <div className="bg-white/80 rounded-2xl border-2 border-cocoa/15 p-4 shadow-sm flex flex-col items-center justify-center relative min-h-[260px]">
        {/* Thought bubble zone */}
        <div className="h-12 flex items-end justify-center mb-1">
          <ThoughtBubble bubble={bubble} />
        </div>

        {/* Kitten container with Flip wrapper and Particles */}
        <div className="relative inline-flex items-center justify-center">
          <div
            className="transition-transform duration-200"
            style={{
              transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
            }}
          >
            <Kitten
              behavior={behavior}
              size={size}
              cone={cone}
              className="cursor-pointer"
              onClick={handleSpriteTap}
            />
          </div>

          {/* Floating particle burst overlay */}
          {particleType && (
            <Particles
              key={particleBurst}
              type={particleType}
              burst={5}
              behavior={behavior}
              onComplete={() => setParticleType(null)}
            />
          )}
        </div>

        {/* Subtitle status bar */}
        <div className="mt-3 text-xs text-cocoa/60 flex items-center gap-3">
          <span>Facing: <strong>{facing}</strong></span>
          <span>•</span>
          <span>Bubble: <strong>{bubble || 'none'}</strong></span>
        </div>
      </div>

      {/* Controls: Facing, Size & Cone */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <button
          type="button"
          onClick={() => setFacing((f) => (f === 'right' ? 'left' : 'right'))}
          className="px-2.5 py-2 rounded-xl bg-sage/30 hover:bg-sage/40 font-bold border border-cocoa/10 transition flex items-center justify-center gap-1"
        >
          <span>↔️ Flip:</span>
          <span className="capitalize">{facing}</span>
        </button>

        <button
          type="button"
          onClick={() => setSize((s) => (s === 160 ? 200 : s === 200 ? 120 : 160))}
          className="px-2.5 py-2 rounded-xl bg-sky/30 hover:bg-sky/40 font-bold border border-cocoa/10 transition flex items-center justify-center gap-1"
        >
          <span>🔍 Size:</span>
          <span>{size}px</span>
        </button>

        <button
          type="button"
          onClick={() => setCone((c) => !c)}
          className={`px-2.5 py-2 rounded-xl font-bold border border-cocoa/10 transition flex items-center justify-center gap-1 ${
            cone ? 'bg-sky text-cocoa shadow-xs' : 'bg-cocoa/10 hover:bg-cocoa/15 text-cocoa'
          }`}
        >
          <span>🛡️ Cone:</span>
          <span>{cone ? 'On' : 'Off'}</span>
        </button>
      </div>

      {/* Particles Burst Trigger */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-cocoa/60 block mb-1.5">
          Particles Burst
        </label>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => triggerParticles('hearts')}
            className="py-2 px-3 rounded-xl bg-pink/20 hover:bg-pink/35 border border-pink/30 font-bold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>💕 Hearts</span>
          </button>
          <button
            type="button"
            onClick={() => triggerParticles('stars')}
            className="py-2 px-3 rounded-xl bg-ginger/20 hover:bg-ginger/35 border border-ginger/30 font-bold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>✨ Stars</span>
          </button>
          <button
            type="button"
            onClick={() => triggerParticles('zzz')}
            className="py-2 px-3 rounded-xl bg-sky/20 hover:bg-sky/35 border border-sky/30 font-bold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>💤 Zzz</span>
          </button>
        </div>
      </div>

      {/* Thought Bubble Picker */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-cocoa/60 block mb-1.5">
          Thought Bubble
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setBubble(null)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              bubble === null
                ? 'bg-cocoa text-cream border-cocoa'
                : 'bg-white/60 border-cocoa/20 hover:bg-white'
            }`}
          >
            None
          </button>
          {bubbleKeys.map((key) => {
            const icon = CH4.bubbles[key];
            const isSelected = bubble === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setBubble(key)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 transition ${
                  isSelected
                    ? 'bg-cocoa text-cream border-cocoa'
                    : 'bg-white/60 border-cocoa/20 hover:bg-white'
                }`}
                title={key}
              >
                <span>{icon}</span>
                <span className="capitalize">{key}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 15 Behaviors Selector */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-cocoa/60 block mb-1.5">
          Behaviors ({BEHAVIORS.length} total)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {BEHAVIORS.map((b) => {
            const isActive = behavior === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBehavior(b)}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold text-left border transition flex items-center justify-between ${
                  isActive
                    ? 'bg-ginger text-cocoa font-extrabold border-cocoa/40 shadow-sm'
                    : 'bg-white/60 text-cocoa/80 border-cocoa/15 hover:bg-white'
                }`}
              >
                <span className="capitalize">{b}</span>
                {isActive && <span className="text-cocoa">●</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
