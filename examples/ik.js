// Two-bone IK for foot planting: returns knee and planted foot positions.
export function solveIk(hip, target, l1, l2) {
  const dx = target.x - hip.x;
  const dy = target.y - hip.y;
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.001);
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const base = Math.atan2(dy, dx);
  return {
    knee: { x: hip.x + Math.cos(base - a) * l1, y: hip.y + Math.sin(base - a) * l1 },
    foot: { x: hip.x + Math.cos(base) * d, y: hip.y + Math.sin(base) * d },
    reach: d,
  };
}
