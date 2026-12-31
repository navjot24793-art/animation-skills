// Verlet cloth chain (scarf / cape / braid), pinned at the first point.
export function makeChain(count = 8, segLen = 0.5, y = 10) {
  return Array.from({ length: count }, (_, i) => ({ x: i * segLen, y, px: i * segLen, py: y }));
}
export function stepChain(pts, segLen = 0.5, wind = 0.02, gravity = -0.05, iterations = 3) {
  pts[0].x = 0; pts[0].y = 10;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i];
    const vx = (p.x - p.px) * 0.98 + wind;
    const vy = (p.y - p.py) * 0.98 + gravity;
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;
  }
  for (let k = 0; k < iterations; k++) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      const diff = (d - segLen) / d;
      b.x -= dx * diff; b.y -= dy * diff;
    }
  }
  return pts;
}
