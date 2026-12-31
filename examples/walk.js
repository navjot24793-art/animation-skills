// Opposite-phase walk cycle helpers (original, dependency-free).
export function hipSwing(phase, side, amp = 0.66) {
  return -amp * Math.sin(phase + side * Math.PI);
}
export function kneeBend(phase, side, amp = 0.66) {
  const a = phase + side * Math.PI;
  return 0.12 + amp * 1.05 * Math.max(0, Math.cos(a + 0.35));
}
export function walkPose(phase, amp = 0.66) {
  return {
    hipL: hipSwing(phase, 0, amp),
    hipR: hipSwing(phase, 1, amp),
    kneeL: kneeBend(phase, 0, amp),
    kneeR: kneeBend(phase, 1, amp),
    armL: Math.sin(phase + Math.PI) * 0.7,
    armR: Math.sin(phase) * 0.7,
    bob: Math.abs(Math.sin(phase)) * 0.3,
  };
}
