// src/lib/reactions.js
// Sonidos y reacciones del zorro según el momento de la lección.
import * as Haptics from 'expo-haptics';

let ctx = null;
const getCtx = () => {
  try {
    if (typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch (e) { return null; }
};

const note = (freq, start, dur, type = 'triangle', vol = 0.2) => {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
};

const haptic = (kind) => {
  try {
    if (kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    if (kind === 'error') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    if (kind === 'tap') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  } catch (e) {}
};

// ✅ Acierto: arpegio alegre y ascendente
export const soundCorrect = () => {
  [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.08, 0.22));
  haptic('success');
};

// ❌ Error: dos notas bajas, tono de "uy"
export const soundWrong = () => {
  note(330, 0, 0.18, 'sawtooth', 0.1);
  note(262, 0.16, 0.3, 'sawtooth', 0.1);
  haptic('error');
};

// 💪 Casi: subida corta y ánimo
export const soundAlmost = () => {
  note(494, 0, 0.12);
  note(587, 0.1, 0.18);
  haptic('tap');
};

// 🏆 Victoria: fanfarria completa al terminar un módulo
export const soundVictory = () => {
  const seq = [523, 523, 523, 659, 523, 659, 784];
  seq.forEach((f, i) => note(f, i * 0.14, 0.2));
  note(1047, 1.1, 0.5);
  haptic('success');
};

// 🔥 Racha / "falta poco": tres notas rápidas
export const soundAlmostThere = () => {
  [659, 784, 880].forEach((f, i) => note(f, i * 0.09, 0.14));
  haptic('tap');
};

// Estado visual del zorro según el resultado
export const foxMood = (ok, score) => {
  if (ok === null || ok === undefined) return 'neutral';
  if (ok && score >= 90) return 'cheer';
  if (ok) return 'happy';
  if (score >= 50) return 'almost';
  return 'oops';
};
