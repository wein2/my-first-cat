// Web Audio SFX & file-based 'calling' manager (§7)
// Conforms to docs/ARCHITECTURE.md §7 — silent on all failures.

import { ensureAudioContext, getAudioContext, isAudioUnlocked, SYNTH } from './synth.js';
import { startMusicIfAllowed, setMusicDucked } from './music.js';

const THROTTLE_MS = {
  meow: 800,
  meowHungry: 1000,
  calling: 1500,
  purr: 600,
  eat: 500,
  drink: 500,
  scratch: 500,
  success: 300,
  wrong: 280,
  pop: 70,
};

let soundOn = true;
const lastPlayedAt = {};
const activeHandles = {};

let callingRawBytes = null;
let callingBuffer = null;
let callingFetchPromise = null;
let callingDecodePromise = null;
let callingFailed = false;

function decodeCallingIfReady() {
  const ctx = getAudioContext();
  if (!ctx || !callingRawBytes || callingBuffer || callingDecodePromise || callingFailed) {
    return callingDecodePromise;
  }
  callingDecodePromise = ctx
    .decodeAudioData(callingRawBytes.slice(0))
    .then((decoded) => { callingBuffer = decoded; callingDecodePromise = null; })
    .catch(() => { callingFailed = true; callingDecodePromise = null; });
  return callingDecodePromise;
}

export function preloadSound(name) {
  try {
    if (name !== 'calling') return;
    if (callingBuffer || callingFailed || callingFetchPromise) {
      decodeCallingIfReady();
      return;
    }
    const url = `${import.meta.env.BASE_URL}sounds/cat-calling.mp3`;
    callingFetchPromise = fetch(url)
      .then((res) => { if (!res.ok) throw new Error('404'); return res.arrayBuffer(); })
      .then((bytes) => { callingRawBytes = bytes; callingFetchPromise = null; decodeCallingIfReady(); })
      .catch(() => { callingFailed = true; callingFetchPromise = null; });
  } catch {
    callingFailed = true;
  }
}

export function initAudio() {
  try {
    if (!ensureAudioContext()) return;
    decodeCallingIfReady();
    startMusicIfAllowed();
  } catch { /* silent */ }
}

export function setSoundEnabled(enabled) {
  soundOn = Boolean(enabled);
  if (!soundOn) stopAll();
}

function playCallingBuffer(ctx, buffer) {
  const now = ctx.currentTime;
  const dur = buffer.duration;
  const fadeIn = Math.min(0.14, dur * 0.25);
  const fadeOut = Math.min(0.2, dur * 0.3);
  const src = ctx.createBufferSource();
  const gain = ctx.createGain();
  src.buffer = buffer;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.4, now + fadeIn);
  if (dur > fadeIn + fadeOut) gain.gain.setValueAtTime(0.4, now + dur - fadeOut);
  gain.gain.linearRampToValueAtTime(0.0001, now + dur);

  src.connect(gain); gain.connect(ctx.destination);

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (activeHandles.calling === handle) delete activeHandles.calling;
    setMusicDucked(false);
  };

  src.onended = cleanup;
  setMusicDucked(true);
  src.start(now);

  const handle = {
    stop() {
      try {
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
        gain.gain.linearRampToValueAtTime(0.0001, t + 0.04);
        src.stop(t + 0.045);
      } catch { /* silent */ }
      cleanup();
    },
  };
  activeHandles.calling = handle;
}

export function play(name) {
  try {
    if (!soundOn || !isAudioUnlocked()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    if ((name === 'purr' || name === 'calling') && activeHandles[name]) return;

    const nowMs = Date.now();
    const minGap = THROTTLE_MS[name] ?? 120;
    if (lastPlayedAt[name] && nowMs - lastPlayedAt[name] < minGap) return;
    lastPlayedAt[name] = nowMs;

    if (name === 'calling') {
      if (callingBuffer && !callingFailed) {
        playCallingBuffer(ctx, callingBuffer);
        return;
      }
      preloadSound('calling');
      const fallback = SYNTH.meow(ctx, () => {
        if (activeHandles.calling === fallback) delete activeHandles.calling;
      });
      activeHandles.calling = fallback;
      return;
    }

    const builder = SYNTH[name];
    if (!builder) return;

    if (activeHandles[name] && (name === 'eat' || name === 'drink' || name === 'scratch')) {
      activeHandles[name].stop?.();
      delete activeHandles[name];
    }

    const handle = builder(ctx, () => {
      if (activeHandles[name] === handle) delete activeHandles[name];
    });
    activeHandles[name] = handle;
  } catch { /* silent */ }
}

export function stop(name) {
  try {
    const handle = activeHandles[name];
    if (handle) {
      delete activeHandles[name];
      handle.stop?.();
    }
    if (name === 'calling') setMusicDucked(false);
  } catch { /* silent */ }
}

export function stopAll() {
  try {
    Object.keys(activeHandles).forEach((key) => {
      const h = activeHandles[key];
      delete activeHandles[key];
      h?.stop?.();
    });
    setMusicDucked(false);
  } catch { /* silent */ }
}
