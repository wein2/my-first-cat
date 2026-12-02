// Web Audio SFX & recorded cat vocalizations manager (§7)
// Conforms to docs/ARCHITECTURE.md §7 — silent on all failures.

import { ensureAudioContext, getAudioContext, isAudioUnlocked, SYNTH } from './synth.js';
import { startMusicIfAllowed, setMusicDucked } from './music.js';

const THROTTLE_MS = {
  meow: 800, meowHungry: 1000, calling: 1500, purr: 600,
  eat: 500, drink: 500, scratch: 500, success: 300, wrong: 280, pop: 70,
};
const MEOW_FILES = ['meow-1.mp3', 'meow-2.mp3', 'meow-3.mp3'];
const HUNGRY_FILE = 'meow-hungry.mp3';
const CALLING_FILE = 'cat-calling.mp3';

let soundOn = true;
let lastMeowIdx = -1;
const lastPlayedAt = {}, activeHandles = {}, rawBytes = {}, buffers = {}, fetchPromises = {}, decodePromises = {}, failedFiles = {};

function decodeFileIfReady(file) {
  const ctx = getAudioContext();
  if (!ctx || !rawBytes[file] || buffers[file] || decodePromises[file] || failedFiles[file]) {
    return decodePromises[file] || null;
  }
  decodePromises[file] = ctx
    .decodeAudioData(rawBytes[file].slice(0))
    .then((decoded) => { buffers[file] = decoded; delete decodePromises[file]; return decoded; })
    .catch(() => { failedFiles[file] = true; delete decodePromises[file]; return null; });
  return decodePromises[file];
}

function loadAudioFile(file) {
  if (buffers[file] || failedFiles[file]) return Promise.resolve(buffers[file] || null);
  if (rawBytes[file]) return Promise.resolve(decodeFileIfReady(file));
  if (fetchPromises[file]) return fetchPromises[file];
  const url = `${import.meta.env.BASE_URL}sounds/${file}`;
  fetchPromises[file] = fetch(url)
    .then((res) => { if (!res.ok) throw new Error('404'); return res.arrayBuffer(); })
    .then((bytes) => { rawBytes[file] = bytes; delete fetchPromises[file]; return decodeFileIfReady(file); })
    .catch(() => { delete fetchPromises[file]; return null; });
  return fetchPromises[file];
}

export function preloadSound(name) {
  try { if (name === 'calling') loadAudioFile(CALLING_FILE); } catch { /* silent */ }
}

export function initAudio(onRunning) {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return false;
    [...MEOW_FILES, HUNGRY_FILE].forEach(loadAudioFile);
    decodeFileIfReady(CALLING_FILE);
    startMusicIfAllowed();
    if (ctx.state === 'running') {
      onRunning?.();
      return true;
    }
    ctx.resume?.()
      .then(() => {
        if (ctx.state === 'running') {
          startMusicIfAllowed();
          onRunning?.();
        }
      })
      .catch(() => {});
    return false;
  } catch { return false; }
}

export function setSoundEnabled(enabled) { soundOn = Boolean(enabled); if (!soundOn) stopAll(); }

function pickMeowBuffer() {
  const ready = MEOW_FILES.map((f, idx) => ({ idx, buf: buffers[f] })).filter((r) => r.buf);
  if (!ready.length) return null;
  const pool = ready.length > 1 ? ready.filter((r) => r.idx !== lastMeowIdx) : ready;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  lastMeowIdx = chosen.idx;
  return chosen.buf;
}

function playSampleBuffer(ctx, name, buffer, { peak = 0.34, rate = 1, fadeIn = 0.012, fadeOut = 0.03, duck = false } = {}) {
  const now = ctx.currentTime;
  const effDur = buffer.duration / rate;
  const fi = Math.min(fadeIn, effDur * 0.25);
  const fo = Math.min(fadeOut, effDur * 0.3);
  const src = ctx.createBufferSource();
  const gain = ctx.createGain();
  src.buffer = buffer;
  src.playbackRate.setValueAtTime(rate, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + fi);
  if (effDur > fi + fo) gain.gain.setValueAtTime(peak, now + effDur - fo);
  gain.gain.linearRampToValueAtTime(0.0001, now + effDur);
  src.connect(gain); gain.connect(ctx.destination);

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (activeHandles[name] === handle) delete activeHandles[name];
    if (duck) setMusicDucked(false);
  };
  src.onended = cleanup;
  if (duck) setMusicDucked(true);
  src.start(now);

  const handle = {
    stop() {
      try {
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
        gain.gain.linearRampToValueAtTime(0.0001, t + 0.035);
        src.stop(t + 0.04);
      } catch { /* silent */ }
      cleanup();
    },
  };
  activeHandles[name] = handle;
}

function playSynthFallback(ctx, name) {
  const key = name === 'meowHungry' ? 'meowHungry' : 'meow';
  const fb = SYNTH[key](ctx, () => { if (activeHandles[name] === fb) delete activeHandles[name]; });
  activeHandles[name] = fb;
}

function playRecordedMeow(ctx, hungry) {
  const name = hungry ? 'meowHungry' : 'meow';
  const tryPlay = () => {
    if (hungry) {
      if (buffers[HUNGRY_FILE]) { playSampleBuffer(ctx, name, buffers[HUNGRY_FILE], { peak: 0.34, rate: 1 }); return true; }
      const alt = failedFiles[HUNGRY_FILE] ? pickMeowBuffer() : null;
      if (alt) { playSampleBuffer(ctx, name, alt, { peak: 0.34, rate: 0.9 }); return true; }
      return false;
    }
    const buf = pickMeowBuffer();
    if (!buf) return false;
    playSampleBuffer(ctx, name, buf, { peak: 0.34, rate: 0.95 + Math.random() * 0.1 });
    return true;
  };
  if (tryPlay()) return;
  const inFlight = hungry ? [loadAudioFile(HUNGRY_FILE)] : MEOW_FILES.map(loadAudioFile);
  let settled = false, cancelled = false;
  activeHandles[name] = { stop() { cancelled = true; delete activeHandles[name]; } };
  const timer = setTimeout(() => { if (!settled && !cancelled && soundOn) { settled = true; if (!tryPlay()) playSynthFallback(ctx, name); } }, 40);
  Promise.race(inFlight).then(() => { if (!settled && !cancelled && soundOn && tryPlay()) { settled = true; clearTimeout(timer); } });
}

function playCalling(ctx) {
  const playFallback = () => {
    const alt = pickMeowBuffer();
    if (alt) playSampleBuffer(ctx, 'calling', alt, { peak: 0.36, rate: 0.92, duck: true });
    else playSynthFallback(ctx, 'calling');
  };
  if (buffers[CALLING_FILE] && !failedFiles[CALLING_FILE]) {
    playSampleBuffer(ctx, 'calling', buffers[CALLING_FILE], { peak: 0.42, fadeIn: 0.12, fadeOut: 0.18, duck: true });
    return;
  }
  if (failedFiles[CALLING_FILE]) { playFallback(); return; }
  let cancelled = false;
  activeHandles.calling = { stop() { cancelled = true; delete activeHandles.calling; } };
  loadAudioFile(CALLING_FILE).then((buf) => {
    if (cancelled || !soundOn) return;
    if (buf) playSampleBuffer(ctx, 'calling', buf, { peak: 0.42, fadeIn: 0.12, fadeOut: 0.18, duck: true });
    else playFallback();
  });
}

export function play(name) {
  try {
    if (!soundOn || !isAudioUnlocked()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    if ((name === 'purr' || name === 'calling') && activeHandles[name]) return;
    const nowMs = Date.now();
    if (lastPlayedAt[name] && nowMs - lastPlayedAt[name] < (THROTTLE_MS[name] ?? 120)) return;
    lastPlayedAt[name] = nowMs;

    if (name === 'meow' || name === 'meowHungry') {
      if (activeHandles[name]) { activeHandles[name].stop?.(); delete activeHandles[name]; }
      playRecordedMeow(ctx, name === 'meowHungry');
      return;
    }
    if (name === 'calling') { playCalling(ctx); return; }

    const builder = SYNTH[name];
    if (!builder) return;
    if (activeHandles[name] && (name === 'eat' || name === 'drink' || name === 'scratch')) {
      activeHandles[name].stop?.(); delete activeHandles[name];
    }
    const handle = builder(ctx, () => { if (activeHandles[name] === handle) delete activeHandles[name]; });
    activeHandles[name] = handle;
  } catch { /* silent */ }
}

export function stop(name) {
  try {
    const h = activeHandles[name];
    if (h) { delete activeHandles[name]; delete lastPlayedAt[name]; h.stop?.(); }
    if (name === 'calling') setMusicDucked(false);
  } catch { /* silent */ }
}
export function stopAll() {
  try { Object.keys(activeHandles).forEach((k) => { const h = activeHandles[k]; delete activeHandles[k]; delete lastPlayedAt[k]; h?.stop?.(); }); setMusicDucked(false); } catch { /* silent */ }
}
