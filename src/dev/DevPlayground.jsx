import React, { useState } from 'react';
import Kitten from '../cat/Kitten.jsx';
import ThoughtBubble from '../cat/ThoughtBubble.jsx';
import Particles from '../components/ui/Particles.jsx';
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
];

export default function DevPlayground() {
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
  const [reducedMotion, setReducedMotion] = useState(false);
  const [size, setSize] = useState(160);

  const triggerParticles = (type) => {
    setParticleType(type);
    setParticleBurst((prev) => prev + 1); // trigger new burst
  };

  const bubbleKeys = Object.keys(CH4.bubbles);

  return (
    <div
      className={`min-h-screen bg-cream text-cocoa p-4 max-w-md mx-auto flex flex-col font-sans select-none ${
        reducedMotion ? 'reduce-motion' : ''
      }`}
    >
      {/* Header */}
      <header className="mb-3 flex items-center justify-between border-b border-cocoa/15 pb-2">
        <div>
          <h1 className="text-xl font-extrabold text-cocoa flex items-center gap-1.5">
            <span>🐱</span> Kitten Playground
          </h1>
          <p className="text-xs text-cocoa/70">
            Phase 1 Visual Verification (<code className="bg-cocoa/10 px-1 rounded">?dev=1</code>)
          </p>
        </div>
        <div className="text-xs font-bold px-2.5 py-1 rounded-full bg-sage/20 text-cocoa">
          {behavior}
        </div>
      </header>

      {/* Main Stage Card */}
      <div className="bg-white/80 rounded-2xl border-2 border-cocoa/15 p-4 shadow-sm flex flex-col items-center justify-center relative mb-4 min-h-[260px]">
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
            <Kitten behavior={behavior} size={size} />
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
          <span>•</span>
          <span>Motion: <strong>{reducedMotion ? 'reduced' : 'active'}</strong></span>
        </div>
      </div>

      {/* Controls Section */}
      <div className="space-y-3.5 flex-1 overflow-y-auto pb-6 text-sm">
        {/* Quick Toggles: Facing, Reduced Motion, Size */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setFacing((f) => (f === 'right' ? 'left' : 'right'))}
            className="px-3 py-2 rounded-xl bg-sage/30 hover:bg-sage/40 font-bold text-xs border border-cocoa/10 transition flex items-center justify-center gap-1"
          >
            <span>↔️ Flip:</span>
            <span className="capitalize">{facing}</span>
          </button>

          <button
            type="button"
            onClick={() => setReducedMotion((r) => !r)}
            className={`px-3 py-2 rounded-xl font-bold text-xs border border-cocoa/10 transition flex items-center justify-center gap-1 ${
              reducedMotion ? 'bg-pink/40 text-cocoa' : 'bg-cocoa/10 hover:bg-cocoa/15'
            }`}
          >
            <span>{reducedMotion ? '⏹️' : '▶️'} Motion:</span>
            <span>{reducedMotion ? 'Off' : 'On'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSize((s) => (s === 160 ? 200 : s === 200 ? 120 : 160))}
            className="px-3 py-2 rounded-xl bg-sky/30 hover:bg-sky/40 font-bold text-xs border border-cocoa/10 transition flex items-center justify-center gap-1"
          >
            <span>🔍 Size:</span>
            <span>{size}px</span>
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

        {/* 14 Behaviors Selector */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-cocoa/60 block mb-1.5">
            Behaviors (14 total)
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
    </div>
  );
}
