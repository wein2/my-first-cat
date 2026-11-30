// Gapless Web Audio background music controller (§7)
// Lazily loads ${import.meta.env.BASE_URL}sounds/music.mp3 after the first user tap.

import { getAudioContext, isAudioUnlocked } from './synth.js';

const NORMAL_VOLUME = 0.25;
const DUCKED_VOLUME = 0.08;
const INITIAL_FADE_SEC = 2.0;

let musicOn = true;
let isDucked = false;
let isSilenced = false;
let isTabHidden = typeof document !== 'undefined' ? Boolean(document.hidden) : false;

let musicBuffer = null;
let loadingPromise = null;
let loadFailed = false;

let sourceNode = null;
let gainNode = null;
let startedAtCtxTime = 0;
let pausedOffset = 0;
let hasFadedInOnce = false;
let stopTimer = null;

function getTargetVolume() {
  if (!musicOn || isTabHidden || isSilenced) return 0;
  return isDucked ? DUCKED_VOLUME : NORMAL_VOLUME;
}

function clearStopTimer() {
  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }
}

function loadMusicLazily(ctx) {
  if (musicBuffer || loadFailed || loadingPromise || !ctx) return loadingPromise;
  const url = `${import.meta.env.BASE_URL}sounds/music.mp3`;

  loadingPromise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error('Music load failed');
      return res.arrayBuffer();
    })
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((decoded) => {
      musicBuffer = decoded;
      loadingPromise = null;
      syncMusicState();
    })
    .catch(() => {
      loadFailed = true;
      loadingPromise = null;
    });

  return loadingPromise;
}

function stopSourceWithFade(fadeSec = 0.12) {
  const ctx = getAudioContext();
  if (!sourceNode || !ctx) return;

  try {
    if (musicBuffer && musicBuffer.duration > 0) {
      const elapsed = Math.max(0, ctx.currentTime - startedAtCtxTime);
      pausedOffset = (pausedOffset + elapsed) % musicBuffer.duration;
    }
    const activeSource = sourceNode;
    const activeGain = gainNode;
    sourceNode = null;
    gainNode = null;

    const now = ctx.currentTime;
    if (activeGain) {
      activeGain.gain.cancelScheduledValues(now);
      activeGain.gain.setValueAtTime(Math.max(0, activeGain.gain.value), now);
      activeGain.gain.linearRampToValueAtTime(0, now + fadeSec);
    }

    clearStopTimer();
    stopTimer = setTimeout(() => {
      try { activeSource.stop(); } catch { /* silent */ }
      try { activeSource.disconnect(); } catch { /* silent */ }
      try { activeGain?.disconnect(); } catch { /* silent */ }
      stopTimer = null;
    }, Math.round(fadeSec * 1000) + 25);
  } catch {
    sourceNode = null;
    gainNode = null;
  }
}

function syncMusicState(rampOverrideSec) {
  try {
    if (!isAudioUnlocked() || loadFailed) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    // Pause completely when music toggle is off or browser tab is hidden
    if (!musicOn || isTabHidden) {
      stopSourceWithFade(isTabHidden ? 0.05 : 0.18);
      return;
    }

    if (!musicBuffer) {
      loadMusicLazily(ctx);
      return;
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const target = getTargetVolume();
    const now = ctx.currentTime;

    if (!sourceNode || !gainNode) {
      clearStopTimer();
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = musicBuffer;
      src.loop = true;

      const fadeSec = !hasFadedInOnce ? INITIAL_FADE_SEC : (rampOverrideSec ?? 0.65);
      if (target > 0) {
        hasFadedInOnce = true;
      }

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(target, now + fadeSec);

      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(0, pausedOffset % musicBuffer.duration);

      sourceNode = src;
      gainNode = gain;
      startedAtCtxTime = now;
      return;
    }

    // Smooth gain transition for ducking (~0.08) or Chapter 6 / Emergency silence (0)
    const rampSec = rampOverrideSec ?? (isSilenced ? 0.45 : isDucked ? 0.2 : 0.65);
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(Math.max(0, gainNode.gain.value), now);
    gainNode.gain.linearRampToValueAtTime(target, now + rampSec);
  } catch {
    // Audio failures remain completely silent
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    isTabHidden = Boolean(document.hidden);
    syncMusicState(0.5);
  });
}

export function startMusicIfAllowed() {
  syncMusicState();
}

export function setMusicEnabled(enabled) {
  const next = Boolean(enabled);
  if (musicOn === next) return;
  musicOn = next;
  syncMusicState(0.5);
}

export function setMusicDucked(ducked) {
  const next = Boolean(ducked);
  if (isDucked === next) return;
  isDucked = next;
  syncMusicState(next ? 0.2 : 0.45);
}

export function setMusicSilenced(silenced) {
  const next = Boolean(silenced);
  if (isSilenced === next) return;
  isSilenced = next;
  syncMusicState(next ? 0.45 : 0.75);
}
