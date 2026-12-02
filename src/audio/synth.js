// Web Audio shared context and synthesized sound recipes (§7)

let audioCtx = null;
let unlocked = false;
let cachedNoiseBuffer = null;

export function ensureAudioContext() {
  try {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state !== 'running') {
      audioCtx.resume().catch(() => {});
      try {
        const silent = audioCtx.createBuffer(1, 1, 22050);
        const src = audioCtx.createBufferSource();
        src.buffer = silent;
        src.connect(audioCtx.destination);
        src.start(0);
      } catch {
        // silent
      }
    }
    unlocked = true;
    return audioCtx;
  } catch {
    return null;
  }
}

export function getAudioContext() { return audioCtx; }
export function isAudioUnlocked() { return unlocked && Boolean(audioCtx); }

function getNoiseBuffer(ctx) {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const len = Math.floor(ctx.sampleRate * 2);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  cachedNoiseBuffer = buf;
  return buf;
}

function makeMeow(ctx, hungry, onEnded) {
  const now = ctx.currentTime;
  const dur = hungry ? 0.58 : 0.42;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(hungry ? 1500 : 1650, now);

  if (hungry) {
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.4);
    osc.frequency.exponentialRampToValueAtTime(430, now + dur);
  } else {
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.exponentialRampToValueAtTime(820, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(450, now + dur);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.17, now + 0.035);
  gain.gain.setValueAtTime(0.15, now + dur * 0.65);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  osc.onended = () => onEnded?.();
  osc.start(now); osc.stop(now + dur + 0.02);

  return {
    stop() {
      try {
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
        gain.gain.linearRampToValueAtTime(0.0001, t + 0.03);
        osc.stop(t + 0.035);
      } catch { /* silent */ }
    },
  };
}

function makePurr(ctx, onEnded) {
  const now = ctx.currentTime;
  const dur = 1.2;
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(220, now);

  const modGain = ctx.createGain();
  modGain.gain.setValueAtTime(0.5, now);

  const lfo = ctx.createOscillator();
  const lfoDepth = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(25, now);
  lfoDepth.gain.setValueAtTime(0.45, now);
  lfo.connect(lfoDepth); lfoDepth.connect(modGain.gain);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.22, now + 0.16);
  env.gain.setValueAtTime(0.22, now + dur - 0.25);
  env.gain.linearRampToValueAtTime(0.0001, now + dur);

  noise.connect(filter); filter.connect(modGain); modGain.connect(env); env.connect(ctx.destination);
  noise.onended = () => onEnded?.();
  lfo.start(now); noise.start(now);
  lfo.stop(now + dur + 0.02); noise.stop(now + dur + 0.02);

  return {
    stop() {
      try {
        const t = ctx.currentTime;
        env.gain.cancelScheduledValues(t);
        env.gain.setValueAtTime(Math.max(0.0001, env.gain.value), t);
        env.gain.linearRampToValueAtTime(0.0001, t + 0.04);
        noise.stop(t + 0.05); lfo.stop(t + 0.05);
      } catch { /* silent */ }
    },
  };
}

function makePeriodicLoop(ctx, count, stepSec, renderTick, onEnded) {
  let stopped = false;
  const timers = [];
  for (let i = 0; i < count; i++) {
    timers.push(setTimeout(() => { if (!stopped) { try { renderTick(ctx); } catch { /* silent */ } } }, Math.round(i * stepSec * 1000)));
  }
  timers.push(setTimeout(() => { if (!stopped) onEnded?.(); }, Math.round(count * stepSec * 1000)));
  return { stop() { stopped = true; timers.forEach(clearTimeout); onEnded?.(); } };
}

function burstNoise(ctx, freq, peak, dur) {
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.setValueAtTime(freq, t);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(bp); bp.connect(g); g.connect(ctx.destination);
  src.start(t); src.stop(t + dur + 0.01);
}

export const SYNTH = {
  meow: (ctx, onEnded) => makeMeow(ctx, false, onEnded),
  meowHungry: (ctx, onEnded) => makeMeow(ctx, true, onEnded),
  purr: (ctx, onEnded) => makePurr(ctx, onEnded),
  eat: (ctx, onEnded) => makePeriodicLoop(ctx, 7, 0.26, (c) => burstNoise(c, 1150, 0.11, 0.075), onEnded),
  drink: (ctx, onEnded) => makePeriodicLoop(ctx, 6, 0.3, (c) => {
    const t = c.currentTime;
    const osc = c.createOscillator(); const g = c.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(330, t); osc.frequency.exponentialRampToValueAtTime(560, t + 0.085);
    g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(g); g.connect(c.destination); osc.start(t); osc.stop(t + 0.095);
  }, onEnded),
  scratch: (ctx, onEnded) => makePeriodicLoop(ctx, 4, 0.45, (c) => burstNoise(c, 1500, 0.12, 0.2), onEnded),
  success: (ctx, onEnded) => {
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx, arr) => {
      const start = now + idx * 0.095;
      const osc = ctx.createOscillator(); const g = ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start); g.gain.linearRampToValueAtTime(0.14, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
      osc.connect(g); g.connect(ctx.destination);
      if (idx === arr.length - 1) osc.onended = () => onEnded?.();
      osc.start(start); osc.stop(start + 0.25);
    });
    return { stop() {} };
  },
  wrong: (ctx, onEnded) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator(); const filter = ctx.createBiquadFilter(); const g = ctx.createGain();
    osc.type = 'sine'; filter.type = 'lowpass'; filter.frequency.setValueAtTime(700, now);
    osc.frequency.setValueAtTime(330, now); osc.frequency.linearRampToValueAtTime(294, now + 0.11);
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.09, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);
    osc.connect(filter); filter.connect(g); g.connect(ctx.destination);
    osc.onended = () => onEnded?.(); osc.start(now); osc.stop(now + 0.24);
    return { stop() {} };
  },
  pop: (ctx, onEnded) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator(); const g = ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(430, now); osc.frequency.exponentialRampToValueAtTime(670, now + 0.06);
    g.gain.setValueAtTime(0.11, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(g); g.connect(ctx.destination);
    osc.onended = () => onEnded?.(); osc.start(now); osc.stop(now + 0.07);
    return { stop() {} };
  },
};
