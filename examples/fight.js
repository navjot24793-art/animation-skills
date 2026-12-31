// Fight beat timing: anticipation -> strike -> impact -> recoil -> settle.
export const ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  in: (t) => t * t * t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2),
};
// Attack offset over t seconds (0..0.5): wind back, strike through, settle.
export function attackOffset(t) {
  if (t < 0.12) return -0.6 * ease.out(t / 0.12);
  if (t < 0.2) return -0.6 + 1.8 * ease.in((t - 0.12) / 0.08);
  return 1.2 - 0.2 * ease.out((t - 0.2) / 0.3);
}
export function kneelPose(t) {
  const e = ease.inOut(Math.min(1, Math.max(0, t)));
  return { hipDrop: 4.5 * e, knee: 2.2 * e, headBow: 0.6 * e, wingDroop: -0.8 * e };
}
