// The face: one small picture of a glowing head, worked out pixel by pixel and packed two pixels to a terminal cell.
// The feelings' colours, eye shapes and the way the colours travel are adapted from visi by joshkim456
// (https://github.com/joshkim456/visi), MIT License, Copyright (c) 2026 joshkim456. See NOTICE.

export type Feeling = {
  ramp: number[]; eyeW: number; eyeH: number; tilt: number; uneven: number; lidTop: number; lidLean: number; lidLow: number; lowLean: number
  gx: number; gy: number; wide: number; tall: number; jaw: number; roll: number; lift: number; lean: number
  flowX: number; flowY: number; swirl: number; pace: number; spikes: number; bounce: number; tremble: number; glow: number; hue: number; ball: number; shut: number
}
const REST: Omit<Feeling, 'ramp'> = { eyeW: 1, eyeH: 1, tilt: 0, uneven: 0, lidTop: 2, lidLean: 0, lidLow: 2, lowLean: 0, gx: 0, gy: 0, wide: 1, tall: 1, jaw: 0, roll: 0, lift: 0, lean: 0, flowX: 0.5, flowY: 0.5, swirl: 0.3, pace: 1, spikes: 0, bounce: 0, tremble: 0, glow: 1, hue: 0, ball: 0, shut: 0 }
const feel = (ramp: number[], more: Partial<Feeling> = {}): Feeling => ({ ...REST, ramp, ...more })
export const FEELINGS = {
  calm: feel([0.2, 0.3, 0.78, 0.22, 0.42, 0.9, 0.26, 0.55, 0.96, 0.36, 0.68, 0.98, 0.5, 0.8, 0.99, 0.68, 0.9, 1]),
  warm: feel([0.74, 0.6, 0.8, 0.74, 0.4, 0.62, 0.94, 0.36, 0.5, 0.96, 0.4, 0.4, 0.97, 0.55, 0.22, 1, 0.9, 0.12], { eyeW: 1.3, eyeH: 1.1, lidLow: 0.3, lowLean: 0.2, wide: 1.04, jaw: 0.25, roll: 0.05, flowX: 0.2, flowY: 0.7 }),
  curious: feel([0.72, 0.55, 0.96, 0.55, 0.55, 0.98, 0.4, 0.7, 0.98, 0.34, 0.86, 0.9, 0.46, 0.92, 0.7, 0.76, 0.96, 0.45], { eyeW: 1.1, eyeH: 1.2, uneven: 0.32, tall: 1.03, roll: 0.2, lean: 0.03, flowX: 1.6, flowY: 0.3 }),
  unsure: feel([0.74, 0.73, 0.8, 0.69, 0.66, 0.82, 0.66, 0.7, 0.78, 0.68, 0.77, 0.71, 0.74, 0.81, 0.64, 0.82, 0.83, 0.6], { lidTop: 0.6, lidLean: -0.4, uneven: 0.12, wide: 0.97, roll: -0.08, flowX: -0.6, swirl: 0.9 }),
  delighted: feel([1, 0.56, 0.76, 1, 0.45, 0.6, 1, 0.5, 0.4, 1, 0.66, 0.25, 1, 0.83, 0.2, 1, 0.95, 0.36], { eyeW: 1.45, eyeH: 1.35, lidLow: 0.02, lowLean: 0.3, wide: 1.06, tall: 1.02, jaw: 0.4, flowX: 0.8, flowY: 1.4, swirl: 1.2, bounce: 1 }),
  startled: feel([0.96, 0.98, 1, 0.8, 0.93, 1, 0.7, 0.9, 0.98, 0.8, 0.95, 0.86, 0.95, 0.97, 0.7, 1, 0.95, 0.56], { eyeW: 1.45, eyeH: 1.65, wide: 0.94, tall: 1.06, flowX: 0, flowY: 3, spikes: 1 }),
  angry: feel([1, 0.8, 0.26, 1, 0.5, 0.15, 0.98, 0.28, 0.12, 0.9, 0.14, 0.14, 0.79, 0.08, 0.2, 0.62, 0.05, 0.22], { eyeW: 1.45, eyeH: 1.35, lidTop: 0.35, lidLean: 0.55, wide: 1.06, tall: 0.94, jaw: 0.55, flowX: 0, flowY: 2.4, swirl: 0.15, tremble: 0.5, spikes: 0.7 }),
  deflated: feel([0.5, 0.56, 0.7, 0.46, 0.52, 0.68, 0.42, 0.5, 0.66, 0.42, 0.52, 0.62, 0.46, 0.56, 0.6, 0.52, 0.6, 0.6], { eyeW: 1.1, eyeH: 0.8, lidTop: 0.25, lidLean: -0.45, gy: -0.9, wide: 0.97, tall: 0.95, roll: 0.1, lift: -0.05, flowX: 0, flowY: -0.5, swirl: 0 }),
  docile: feel([0.3, 0.68, 0.52, 0.36, 0.74, 0.54, 0.45, 0.8, 0.56, 0.56, 0.86, 0.6, 0.68, 0.9, 0.66, 0.8, 0.95, 0.74], { eyeW: 0.9, eyeH: 0.8, gy: 0.45, lift: -0.015, flowX: 0.15, flowY: 0.3, swirl: 0.1 }),
  asleep: feel([0.16, 0.18, 0.46, 0.2, 0.26, 0.6, 0.26, 0.36, 0.72, 0.36, 0.46, 0.78, 0.48, 0.56, 0.82, 0.6, 0.66, 0.86], { roll: 0.13, lift: -0.045, gy: -0.6, flowX: 0.1, flowY: 0.2, swirl: 0.1, pace: 0.5, glow: 0.25, shut: 1 }),
} satisfies Record<string, Feeling>
export type FeelingName = keyof typeof FEELINGS
export type Activity = 'idle' | 'listening' | 'thinking' | 'working'
const LAYER: Record<Activity, Partial<Feeling>> = {
  idle: {},
  listening: { hue: 40, pace: 0.4, lean: 0.05, eyeW: 1.12, eyeH: 1.2 },
  thinking: { hue: -40, pace: 1.5, gx: 0.9, gy: 1.2, roll: 0.08, swirl: 0.5 },
  working: { pace: 1.8, ball: 1 },
}
const TIMES = new Set(['pace', 'eyeW', 'eyeH'])

export type Face = { now: Feeling; feeling: FeelingName; activity: Activity; t: number; fx: number; fy: number; fs: number; pop: number; popV: number; blink: number; nextBlink: number; lookX: number; lookY: number; nextLook: number; seed: number; look: Look }
export const newFace = (): Face => ({ now: { ...FEELINGS.calm, ramp: [...FEELINGS.calm.ramp] }, feeling: 'calm', activity: 'idle', t: 0, fx: 0, fy: 0, fs: 0, pop: 0, popV: 0, blink: 0, nextBlink: 2.2, lookX: 0, lookY: 0, nextLook: 3, seed: 7, look: { ...LOOKS[0]! } })
/** A face as it stands, to come back to later. */
export const copy = (f: Face): Face => ({ ...f, now: { ...f.now, ramp: [...f.now.ramp] }, look: { ...f.look } })
export const restore = (f: Face, from: Face) => { const look = f.look; Object.assign(f, copy(from)); f.look = { ...f.look, name: look.name, ears: look.ears } }
const rand = (f: Face) => { f.seed = (f.seed * 16807) % 2147483647; return f.seed / 2147483647 }

/** A new feeling arrives with a push: it stretches or squashes, then rings out. */
export function show(f: Face, feeling: FeelingName, activity: Activity) {
  if (feeling !== f.feeling || activity !== f.activity) f.popV += feeling === 'startled' || feeling === 'delighted' ? 7 : feeling === 'deflated' || feeling === 'angry' ? -5 : activity !== f.activity ? 2.2 : 3
  f.feeling = feeling; f.activity = activity
}
/** Changes character: the old head melts into the new one. */
export function wear(f: Face, to: Look) { f.popV += 5; f.look = { ...f.look, name: to.name, ears: to.ears }; target.set(f, to) }
const target = new WeakMap<Face, Look>()
export function step(f: Face, dt: number) {
  f.t += dt
  const to = target.get(f); if (to) { const q = 1 - Math.exp(-dt * 7), mine = f.look as unknown as Record<string, number>; for (const [k, v] of Object.entries(to)) if (typeof v === 'number') mine[k] = mine[k]! + (v - mine[k]!) * q }
  const goal = FEELINGS[f.feeling] as Feeling, layer = LAYER[f.activity], quick = 1 - Math.exp(-dt * (f.feeling === 'startled' ? 12 : 5)), n = f.now as unknown as Record<string, number>
  for (const key of Object.keys(REST)) { const own = (goal as unknown as Record<string, number>)[key] ?? 0, more = (layer as Record<string, number>)[key]; const to = more === undefined ? own : TIMES.has(key) ? own * more : own + more; n[key] = (n[key] ?? 0) + (to - (n[key] ?? 0)) * (key === 'ball' ? 1 - Math.exp(-dt * 4) : quick) }
  for (let i = 0; i < 18; i++) f.now.ramp[i] = f.now.ramp[i]! + (goal.ramp[i]! - f.now.ramp[i]!) * quick
  const p = dt * f.now.pace * 0.55; f.fx += p * f.now.flowX; f.fy += p * f.now.flowY; f.fs += p * (0.4 + f.now.swirl)
  for (let i = 0; i < 3; i++) { const h = dt / 3; f.popV += (-380 * f.pop - 11.7 * f.popV) * h; f.pop += f.popV * h }
  f.nextBlink -= dt; if (f.nextBlink < 0 && f.nextBlink > -0.11) f.blink += (1 - f.blink) * Math.min(1, dt * 30); else { f.blink -= f.blink * Math.min(1, dt * 12); if (f.nextBlink <= -0.11) f.nextBlink = 2.4 + rand(f) * 3.6 }
  f.nextLook -= dt; if (f.nextLook < 0) { f.nextLook = 1.4 + rand(f) * 3; const on = f.activity === 'idle' ? 1 : 0.5; f.lookX = (rand(f) * 2 - 1) * 0.7 * on; f.lookY = (rand(f) * 2 - 1) * 0.4 * on }
}

/** A character: the shape of its head, where its eyes sit, and what grows on top. The feelings and colours are the same for all. */
export type Look = { name: string; wide: number; tall: number; top: number; low: number; taper: number; jaw: number; eyeX: number; eyeY: number; eyeW: number; eyeH: number; eyeP: number; ears: '' | 'bear' | 'cat' | 'bunny'; shoulders: number; neck: number; chin: number; throat: number; square: number }
const look = (name: string, more: Partial<Look> = {}): Look => ({ name, wide: 1, tall: 1, top: 2.15, low: 2.45, taper: 0, jaw: 1, eyeX: 0.40, eyeY: -0.10, eyeW: 1, eyeH: 1, eyeP: 2.3, ears: '', shoulders: 1, neck: 0.095, chin: 0, throat: 0, square: 9, ...more })
export const LOOKS: readonly Look[] = [
  look('Round'),
  look('Tall', { wide: 0.72, tall: 1.2, top: 3.4, low: 3.4, jaw: 0, eyeX: 0.42, eyeY: 0.14, eyeW: 1.15, eyeH: 1.05, eyeP: 4, shoulders: 0.92 }),
  look('Flame', { wide: 0.86, tall: 1.22, top: 1.5, low: 2.1, taper: 0.5, jaw: 1.2, eyeX: 0.36, eyeY: -0.22, eyeW: 0.95, eyeH: 0.95, eyeP: 3.2, neck: 0.08 }),
  look('Block', { wide: 0.98, tall: 0.92, top: 6, low: 3, jaw: 0.2, eyeX: 0.42, eyeY: 0.06, eyeW: 1.3, eyeH: 0.72, eyeP: 4, shoulders: 1.5, square: 14 }),
  look('Pebble', { wide: 1.16, tall: 0.78, top: 2.1, low: 2.1, jaw: 0, eyeX: 0.34, eyeY: 0.02, eyeW: 0.8, eyeH: 1.15, eyeP: 3.2 }),
  look('Sentinel', { wide: 0.88, tall: 0.88, top: 7, low: 2.7, jaw: 0, chin: 0.30, eyeX: 0.44, eyeY: 0.12, eyeW: 1.25, eyeH: 0.62, eyeP: 2.6, shoulders: 1.62, neck: 0.088, throat: 0.075, square: 24 }),
  look('Bear', { wide: 1.02, tall: 0.94, ears: 'bear', eyeX: 0.37, eyeY: -0.04, eyeW: 0.86, eyeH: 0.9, shoulders: 1.15 }),
  look('Dome', { wide: 1, tall: 0.98, top: 1.95, low: 7, jaw: 0, eyeX: 0.40, eyeY: -0.22, eyeW: 1.35, eyeH: 1.3, eyeP: 2, shoulders: 1.5, square: 14 }),
  look('Bunny', { wide: 0.9, tall: 0.84, ears: 'bunny', eyeX: 0.40, eyeY: -0.02, eyeW: 0.92, eyeH: 1.05, shoulders: 0.88 }),
]

const BACK = [0, 0, 0] as const
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v), smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Where the lower half block starts in a cell, and how tall a cell is for its width, as Apple Terminal draws them. */
const SPLIT = 0.58, CELL = 2.13
// always the same character in its own two colours: Terminal can be caught between two pictures, and then nothing foreign shows
const held = new WeakMap<Face, Uint8Array>()
/** The pixel texture: rounding is scattered over four by four points. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
/** Draws the face into `columns` by `rows` cells, each a lower half block: [character, colour of the lower part, colour of the upper one]. */
/** Apple Terminal runs out of colours: past about 310 different pairs on screen it paints cells in whatever came before (white strips, holes).
 * So a picture keeps its commonest pairs, the ones already up first, and every other cell takes the nearest of those. */
const PAIRS = 96
const inUse = new WeakMap<Face, Map<number, number>>()
const nib = (v: number) => ((v >> 20) & 15) << 8 | ((v >> 12) & 15) << 4 | ((v >> 4) & 15)
function few(f: Face, out: Uint32Array) {
  const tally = new Map<number, number>(), before = inUse.get(f), keys = new Int32Array(out.length / 3)
  for (let i = 0; i < keys.length; i++) { const k = nib(out[i * 3 + 2]!) << 12 | nib(out[i * 3 + 1]!); keys[i] = k; tally.set(k, (tally.get(k) ?? 0) + 1) }
  if (tally.size <= PAIRS) { inUse.set(f, tally); return }
  const order = [...tally].map(([k, n]) => [k, n + (before?.has(k) ? 4 : 0)] as const).sort((a, b) => b[1] - a[1]), kept = order.slice(0, PAIRS).map(one => one[0]), to = new Map<number, number>(kept.map(k => [k, k]))
  for (const [k] of order.slice(PAIRS)) {
    let best = 1e9, pick = kept[0]!
    for (const q of kept) { let d = 0; for (let sh = 0; sh < 24 && d < best; sh += 4) { const e = ((k >> sh) & 15) - ((q >> sh) & 15); d += e * e } if (d < best) { best = d; pick = q } }
    to.set(k, pick)
  }
  const wide = (n: number) => ((n >> 8) & 15) * 17 << 16 | ((n >> 4) & 15) * 17 << 8 | (n & 15) * 17
  for (let i = 0; i < keys.length; i++) { const k = to.get(keys[i]!)!; if (k !== keys[i]) { out[i * 3 + 2] = wide(k >> 12); out[i * 3 + 1] = wide(k & 4095) } }
  inUse.set(f, new Map(kept.map(k => [k, 1])))
}
/** The height the face is placed by. The panel grows and shrinks by a line or two as the chat works; the face stays where it is. */
const stood = new WeakMap<Face, number>()
export function draw(f: Face, columns: number, rows: number, title = ''): Uint32Array {
  const kept = stood.get(f), basis = kept && Math.abs(kept - rows) <= 4 ? kept : rows; stood.set(f, basis)
  const W = columns, H = rows * 2, n = f.now, t = f.t, L = f.look, out = new Uint32Array(columns * rows * 3), px = new Float32Array(W * H * 3), high = basis * CELL, S = Math.min(W * (L.wide * L.shoulders > 1.3 ? 0.98 : 1.06), high * 0.94), floor = (high / 2 - rows * CELL) / S, rise = Math.max(0, high / S - 1) * 0.22 + (L.ears === 'bunny' ? -0.07 : L.ears ? -0.02 : 0)
  const bob = Math.abs(Math.sin(t * 5.2)) * 0.045 * n.bounce + Math.sin(t * 1.25) * 0.008, shake = n.tremble * Math.sin(t * 47) * 0.010, ball = smooth(0, 1, n.ball), pop = clamp(f.pop, -0.28, 0.28)
  const hw0 = 0.335 * L.wide * n.wide * (1 + n.lean) * Math.exp(-0.42 * pop), hh0 = 0.335 * L.tall * n.tall * (1 + n.lean) * Math.exp(0.5 * pop), br = 0.235 * (1 + 0.035 * Math.sin(t * 3.1)), hw = mix(hw0, br, ball), hh = mix(hh0, br, ball), cy = mix(0.075 + rise, rise * 0.6, ball) + n.lift * (1 - ball) + bob, cx = shake
  const roll = n.roll * (1 - ball) + Math.sin(t * 0.7) * 0.018, cr = Math.cos(roll), sr = Math.sin(roll), spin = t * 2.6 * ball
  const look = { x: clamp(n.gx * 0.75 + f.lookX, -1, 1), y: clamp(n.gy * 0.7 + f.lookY, -1, 1) }, shut = clamp(Math.max(f.blink, n.shut))
  const a = (n.hue * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), r: number[] = []
  for (let k = 0; k < 18; k += 3) { const c0 = n.ramp[k]!, c1 = n.ramp[k + 1]!, c2 = n.ramp[k + 2]!, y0 = 0.299 * c0 + 0.587 * c1 + 0.114 * c2, i0 = 0.596 * c0 - 0.274 * c1 - 0.322 * c2, q0 = 0.211 * c0 - 0.523 * c1 + 0.312 * c2, i2 = ca * i0 - sa * q0, q2 = sa * i0 + ca * q0; r.push(clamp(y0 + 0.956 * i2 + 0.621 * q2), clamp(y0 - 0.272 * i2 - 0.647 * q2), clamp(y0 - 1.106 * i2 + 1.703 * q2)) }
  const aa = 1.15 / S
  const ew = mix(0.170 * L.eyeW, 0.200, ball) * n.eyeW, eh = mix(0.200 * L.eyeH, 0.215, ball) * n.eyeH, ex = mix(L.eyeX, 0.42, ball), ey = mix(L.eyeY, -0.10, ball), deep = cy - hh0 - floor
  // colours change slowly, so each is worked out once for two by two points; edges and eyes stay exact. Empty dark is skipped.
  const half = (W >> 1) + 1, tint = new Float32Array(half * 3), done = new Uint8Array(half), bodyTop = cy - hh0 * 0.93, reach = Math.max(hw, hh) * (L.ears === 'bunny' ? 2.25 : L.ears || n.spikes > 0.02 || L.taper ? 1.6 : 1.3), bodyOn = ball < 0.6
  for (let j = 0; j < H; j++) { if (!(j & 1)) done.fill(0); for (let i = 0; i < W; i++) {
    const X = (i + 0.5 - W / 2) / S, Y = (high / 2 - ((j >> 1) + (j & 1 ? (1 + SPLIT) / 2 : SPLIT / 2)) * CELL) / S; let R: number = BACK[0], G: number = BACK[1], B: number = BACK[2]
    const inHead = Math.abs(X - cx) < reach && Math.abs(Y - cy) < reach; if (!inHead && (!bodyOn || Y > bodyTop)) continue
    // shoulders
    if (bodyOn && Y < bodyTop + 0.03) { const dy = bodyTop - Y, half = L.neck + (0.275 * L.shoulders + 0.05 * clamp(dy / 0.8)) * (1 - Math.exp(-Math.max(dy - L.throat, 0) * L.square)), e = Math.min(half - Math.abs(X - cx * 0.4), dy + 0.02), m = clamp(e / aa + 0.5) * (1 - ball * 1.6 > 0 ? 1 - ball * 1.6 : 0) * (1 - smooth(deep * 0.34, deep * 0.84, dy)); if (m > 0) { const u = smooth(-0.3, 0.3, X + 0.06 * Math.sin(f.fx * 3)), k = smooth(0, Math.max(0.2, deep * 0.5), dy + 0.03 * Math.sin(f.fy * 3 + X * 6)); for (let c = 0; c < 3; c++) { const v = mix(mix(r[12 + c]!, r[6 + c]!, u), mix(r[3 + c]!, r[9 + c]!, 1 - u), k) * 0.92; if (c === 0) R = mix(R, v, m); else if (c === 1) G = mix(G, v, m); else B = mix(B, v, m) } } }
    // the head, in its own turned space: -1 to 1 each way
    if (inHead) {
    const qx = X - cx, qy = Y - cy, lx = (cr * qx + sr * qy) / hw; let ly = (-sr * qx + cr * qy) / hh
    const narrow = L.taper * (1 - ball) * smooth(-0.35, 1.05, ly), low = (1 - narrow) * (1 - L.chin * (1 - ball) * smooth(0.55, -1.05, ly)) * (1 + (1 - ball) * (L.jaw * (0.055 + 0.07 * n.jaw) * Math.exp(-((ly + 0.42) / 0.5) * ((ly + 0.42) / 0.5)) - 0.03 * smooth(0, 0.8, ly))), pw = mix(mix(L.low, L.top, smooth(-0.5, 0.5, ly)), 2, ball), r2 = lx * lx + ly * ly, ang = n.spikes > 0.02 || ball > 0.02 ? Math.atan2(lx, ly) : 0
    // well inside, the outline does not matter
    let rad = r2 < 0.36 ? Math.sqrt(r2) : Math.pow(Math.pow(Math.abs(lx / low), pw) + Math.pow(Math.abs(ly), pw), 1 / pw)
    if (n.spikes > 0.02 && ball < 0.5) { const c = Math.abs(ang); if (c < 0.95) { const s = ang * 4.6, k = Math.floor(s + 0.5), fr = Math.abs(s - k) * 2, tallness = 0.55 + 0.45 * Math.sin(k * 12.9 + Math.floor(t * 9) * 2.1); rad /= 1 + n.spikes * 0.34 * tallness * Math.max(0, 1 - fr * 1.15) * (1 - c / 1.05) } }
    if (ball > 0.02) rad /= 1 + ball * 0.055 * Math.max(0, Math.sin(ang * 11 + t * 7) * Math.sin(ang * 3 - t * 4.4))
    // ears: part of the same glowing shape
    let earIn = 0
    if (L.ears && ball < 0.6) {
      const g = (1 - ball / 0.6), ax = Math.abs(lx), wag = 0.03 * Math.sin(t * 1.7 + (lx > 0 ? 1 : 0)) + 0.12 * pop; let e = -1
      if (L.ears === 'bear') { const d = Math.hypot((ax - 0.72) * hw, (ly - 0.80 - wag) * hh); e = 0.098 * g - d; earIn = clamp(1 - d / 0.055) }
      else if (L.ears === 'cat') { const u = (ax - 0.56) / 0.38, v = (ly - 0.50) / (0.87 * g + 1e-3); e = Math.min(v, 1 - v - Math.abs(u - 0.28 * v) * 1.15) * 0.16; earIn = clamp((1 - v - Math.abs(u - 0.28 * v) * 1.15 - 0.22) * 3) * (v > 0.2 ? 1 : 0) }
      else { const bend = lx > 0 ? 0.10 * smooth(0.6, 2, ly) : -0.02, u = (ax - 0.36 - bend - wag * 0.6) / 0.21, top = 0.8 + 1.12 * g, mid = (0.6 + top) / 2, v = (ly - mid) / ((top - 0.6) / 2); e = (1 - Math.pow(Math.pow(Math.abs(u), 2.4) + Math.pow(Math.abs(v), 2.8), 1 / 2.5)) * 0.075; earIn = clamp(1.25 - Math.hypot(u * 1.9, v * 1.15)) }
      const was = (1 - rad) * Math.min(hw, hh); if (e > was) rad = 1 - e / Math.min(hw, hh); else earIn *= was > 0.02 ? 0 : 1
    }
    const m = clamp(((1 - rad) * Math.min(hw, hh)) / aa + 0.5)
    if (m > 0) {
      const q = (i >> 1) * 3
      if (!done[i >> 1]) {
      done[i >> 1] = 1
      const rr = Math.min(rad, 1), rim = 1 - Math.sqrt(Math.max(0, 1 - rr * rr)), tw = n.swirl * 0.9 * Math.sin(f.fs * 1.7 - 2.4 * rr) + spin, c = Math.cos(tw), s = Math.sin(tw), ax = c * lx - s * ly, ay = s * lx + c * ly
      const slide = 0.2 * (n.flowX * 0.8 * Math.sin(3.2 * ax - 3 * f.fx + 1.3 * ay) + clamp(n.flowY, -1.5, 1.5) * Math.sin(3.2 * ay - 3 * f.fy + 1.1 * ax) + 0.35 * Math.sin(f.fs * 1.3 + 2 * ax)), along = clamp((1 - ay) * 0.5 - 0.1 * rim * rim + slide) * 5, at = Math.min(4, Math.floor(along)), part = along - at, jaw = 0.7 * rim * rim * rim * smooth(0.1, -0.8, ly)
      let g0 = mix(mix(r[at * 3]!, r[at * 3 + 3]!, part), r[15]!, jaw), g1 = mix(mix(r[at * 3 + 1]!, r[at * 3 + 4]!, part), r[16]!, jaw), g2 = mix(mix(r[at * 3 + 2]!, r[at * 3 + 5]!, part), r[17]!, jaw)
      const dim = 1 - 0.22 * earIn, shade = dim * (1.04 - 0.30 * rim * rim + 0.10 * clamp(ly) * (1 - rim)); tint[q] = g0 * shade; tint[q + 1] = g1 * shade; tint[q + 2] = g2 * shade
      }
      let h0 = tint[q]!, h1 = tint[q + 1]!, h2 = tint[q + 2]!
      // eyes: white, with a soft light round them; lids cut them, a blink closes them to a line
      for (const side of [-1, 1]) {
        const big = 1 + (side > 0 ? n.uneven : -n.uneven * 0.35), gw = ew * big * (1 + 0.05 * shut), gh = eh * big, ux = (lx - side * ex - look.x * 0.15) / gw, uy = (ly - ey - look.y * 0.11) / gh, outer = ux * side; if (ux * ux > 6 || uy * uy > 6) continue
        const open = 1 - shut, sag = shut * 0.62 * (ux * ux - 0.45), vy = uy / Math.max(open, 0.30) - sag / Math.max(open, 0.30), e = 1 - Math.pow(Math.pow(Math.abs(ux), L.eyeP) + Math.pow(Math.abs(vy), L.eyeP), 1 / L.eyeP), soft = aa / (Math.min(gw * hw, gh * hh * Math.max(open, 0.30)))
        let w = clamp(e / soft + 0.5); const lid = (n.lidTop + n.lidLean * outer * 1.4 - uy) / 1, under = (uy + n.lidLow + n.lowLean * -outer * 1.2) / 1, ls = aa / (gh * hh)
        if (shut < 0.6) w *= clamp(lid / ls + 0.5) * clamp(under / ls + 0.5)
        const near = Math.hypot(ux, uy / Math.max(open, 0.3)), glow = 0.34 * n.glow * Math.exp(-Math.max(0, near - 0.75) * 2.6) * (shut > 0.6 ? 0.3 : 1), k = Math.max(w * (0.75 + 0.25 * clamp(n.glow * 1.4)), glow * (1 - w)); h0 = mix(h0, 1, k); h1 = mix(h1, 1, k); h2 = mix(h2, 1, k)
      }
      R = mix(R, h0, m); G = mix(G, h1, m); B = mix(B, h2, m)
    }
    }
    // asleep: small z's drift up from it
    if (n.shut > 0.5) for (let z = 0; z < 3; z++) { const ph = (t * 0.16 + z / 3) % 1, size = Math.max(4, Math.round(W * (0.13 - ph * 0.05))), zx = W / 2 + (cx + hw * 0.80 + 0.03 * Math.sin(ph * 6 + z)) * S + ph * W * 0.04, zy = high / 2 - (cy + hh * (0.78 + ph * 0.75)) * S, u = Math.floor(i - zx), v = Math.floor(((j >> 1) + (j & 1 ? SPLIT : 0)) * CELL - zy), w = Math.max(1, Math.round(size / 5)); if (u >= 0 && v >= 0 && u < size && v < size && (v < w || v >= size - w || Math.abs(u + v - size + 1) < w * 0.9)) { const on = clamp(Math.sin(Math.PI * ph) * (n.shut - 0.5) * 2.4); R = mix(R, 0.66, on); G = mix(G, 0.74, on); B = mix(B, 1, on) } }
    const o = (j * W + i) * 3; px[o] = R; px[o + 1] = G; px[o + 2] = B
  } }
  let last = held.get(f); const was = last?.length === W * H * 3; if (!last || !was) { last = new Uint8Array(W * H * 3); held.set(f, last) }
  const level = (o: number, d: number) => { const v = clamp(px[o]!) * 15 + d, old = last![o]!; if (!was || Math.abs(v - old) > 0.72) last![o] = clamp(Math.round(v), 0, 15); return last![o]! * 17 }
  const pack = (x: number, y: number) => { const o = (y * W + x) * 3; if (px[o]! + px[o + 1]! + px[o + 2]! < 0.16) { last![o] = last![o + 1] = last![o + 2] = 0; return 0 } if (Math.min(px[o]!, px[o + 1]!, px[o + 2]!) > 0.95) { last![o] = last![o + 1] = last![o + 2] = 15; return 0xffffff } const d = (BAYER[(y & 3) * 4 + (x & 3)]! - 7.5) / 16; return (level(o, d) << 16) | (level(o + 1, d) << 8) | level(o + 2, d) }
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) { const c = (y * columns + x) * 3; out[c] = 0x2584; out[c + 2] = pack(x, y * 2); out[c + 1] = pack(x, y * 2 + 1) }
  few(f, out)
  // the title sits in the dark under the shoulders
  const at = rows - 3, from = Math.round((columns - title.length) / 2); if (at > 0 && from > 0) for (let k = 0; k < title.length; k++) { const c = (at * columns + from + k) * 3; out[c] = title.charCodeAt(k); out[c + 1] = 0xdddddd; out[c + 2] = out[c + 2]! }
  return out
}
