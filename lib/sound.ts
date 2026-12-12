// Synthesised sound: drone, metallic tick (pointer), bass stab (section change).
let ctx: AudioContext | null = null;
let filter: BiquadFilterNode;
let track: HTMLAudioElement | null = null;

function tone(freq: number, type: OscillatorType, vol: number, len: number, endFreq = freq) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(endFreq, t + len);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + len);
}

export const tick = (vol = 0.05) => {
  const f = 1800 + Math.random() * 2600;
  tone(f, "square", vol * 0.5, 0.035);
  tone(f * 1.47, "triangle", vol, 0.07);
};
export const stab = () => tone(110, "sine", 0.3, 0.6, 38);
export const sweep = (x: number) => { if (ctx) filter.frequency.setTargetAtTime(150 + x * 900, ctx.currentTime, 0.2); };

export async function startSound(url?: string) {
  ctx = new AudioContext();
  await ctx.resume();
  filter = ctx.createBiquadFilter();
  filter.frequency.value = 300;
  const gain = ctx.createGain();
  gain.gain.value = 0.04;
  filter.connect(gain).connect(ctx.destination);
  if (url) {
    track = new Audio(url);
    track.loop = true;
    track.volume = 0.35;
    track.play().catch(() => { });
  } else [55, 55.4, 82.4].forEach((f) => {
    const o = ctx!.createOscillator();
    o.type = "sawtooth";
    o.frequency.value = f;
    o.connect(filter);
    o.start();
  });
  stab();
}

export function stopSound() {
  track?.pause();
  ctx?.close();
  track = ctx = null;
}
