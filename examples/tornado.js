// Tornado funnel profile: narrow base, flared top, faster spin near ground.
export function funnelRadius(h, base = 2.2, flare = 20.8) {
  return base + flare * Math.pow(h, 1.6);
}
export function funnelSpin(h, top = 2.2, extra = 3.2) {
  return top + (1 - h) * extra;
}
export function shrinkScale(t, from = 1.45, to = 0.3) {
  return from + (to - from) * Math.min(1, Math.max(0, t));
}
