import React from 'react';
import { EVENT } from '../config/event.js';
import { EVENT_COPY } from '../config/content.js';
import logoUrl from '../assets/cat-beach-logo.svg';
import bannerUrl from '../assets/cat-beach-banner.svg';
import { TopBar } from './TopBar.jsx';
import { Button } from './ui/Button.jsx';
import { play } from '../audio/sfx.js';

/**
 * WelcomeSplash - Full-screen event welcome splash shown once per visit
 * for new players (Chapter 1, Step 0) when EVENT.showSplash is true.
 */
export function WelcomeSplash({
  onStart,
  onRequestReset,
  onRequestEmergency,
  onRequestGuide,
}) {
  const handleStart = () => {
    play('pop');
    onStart?.();
  };

  return (
    <div className="relative min-h-dvh w-full flex flex-col overflow-hidden select-none bg-cream">
      {/* Full-screen Banner Background (object-fit: cover, centered) */}
      <img
        src={bannerUrl}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Reachable TopBar (includes 🚨 Emergency) */}
      <div className="relative z-20 w-full max-w-md mx-auto bg-cream shadow-sm">
        <TopBar
          onRequestReset={onRequestReset}
          onRequestEmergency={onRequestEmergency}
          onRequestGuide={onRequestGuide}
        />
      </div>

      {/* Centered Opaque Cream Welcome Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[340px] rounded-3xl bg-cream border-2 border-cocoa/20 shadow-2xl p-6 text-center space-y-4 text-cocoa">
          {EVENT.showLogo && (
            <img
              src={logoUrl}
              alt={EVENT.logoAlt}
              className="w-[72%] max-w-[230px] h-auto mx-auto block select-none"
            />
          )}

          <div className="space-y-2">
            <h1 className="text-lg sm:text-xl font-extrabold text-cocoa leading-snug">
              {EVENT_COPY.splashWelcome}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-cocoa/85 leading-relaxed">
              {EVENT_COPY.splashLead}
            </p>
          </div>

          <Button
            variant="primary"
            onClick={handleStart}
            className="w-full py-3.5 text-base font-extrabold shadow-md"
          >
            {EVENT_COPY.splashStart}
          </Button>
        </div>
      </main>
    </div>
  );
}
