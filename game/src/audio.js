// Tiny WebAudio chimes, made on the spot — no audio files, no network.
let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

export const sounds = {
  found(streak) {
    const base = 660 + Math.min(streak, 8) * 45;
    tone(base, 0, 0.16, 'sine', 0.14);
    tone(base * 1.5, 0.07, 0.22, 'sine', 0.12);
  },
  wrong() {
    tone(180, 0, 0.18, 'triangle', 0.1);
    tone(140, 0.05, 0.2, 'triangle', 0.08);
  },
  hint() {
    tone(880, 0, 0.14, 'sine', 0.08);
    tone(1174, 0.1, 0.18, 'sine', 0.07);
  },
  tick() {
    tone(1050, 0, 0.05, 'square', 0.03);
  },
  win() {
    [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.11, 0.3, 'sine', 0.12));
  },
  lose() {
    [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.14, 0.3, 'triangle', 0.1));
  },
};
