// Plain Node checks, no dependencies: node tests/run-all.js
import assert from 'node:assert';
import { walkPose, hipSwing } from '../examples/walk.js';
import { attackOffset, kneelPose } from '../examples/fight.js';
import { cameraHeight, fovForSubject } from '../examples/camera.js';
import { funnelRadius, funnelSpin, shrinkScale } from '../examples/tornado.js';
import { solveIk } from '../examples/ik.js';
import { makeChain, stepChain } from '../examples/verlet.js';
import { faceState } from '../examples/face.js';

// Walk: legs in opposite phase
assert.ok(Math.abs(hipSwing(1, 0) + hipSwing(1, 1)) < 1e-9);
const w = walkPose(Math.PI / 2);
assert.ok(w.hipL < -0.6 && w.hipR > 0.6, 'one leg forward, one back');

// Fight: wind back, strike through, kneel completes
assert.ok(attackOffset(0.12) < 0 && attackOffset(0.2) > 1);
assert.ok(kneelPose(1).knee > 2 && kneelPose(1).headBow > 0.5);

// Camera: safe shots stay above ground, FOV math sane
for (const [ay, d, p] of [[7.8, 58, 0.07], [7.8, 54, 0.07], [7.8, 42, 0.08]]) {
  assert.ok(cameraHeight(ay, d, p) > 3.5, 'camera above ground');
}
assert.ok(Math.abs(fovForSubject(18, 0.5, 50) - 39.6) < 0.2);

// Tornado: narrow base, wide top, spin faster near ground, shrink ends small
assert.ok(funnelRadius(0) < 3 && funnelRadius(1) > 22);
assert.ok(funnelSpin(0) > funnelSpin(1));
assert.ok(Math.abs(shrinkScale(1) - 0.3) < 0.001);

// IK: foot planted exactly at reachable target
const ik = solveIk({ x: 0, y: 10 }, { x: 3, y: 0 }, 6, 6);
assert.ok(Math.abs(ik.foot.x - 3) < 0.01 && Math.abs(ik.foot.y) < 0.01);

// Verlet: segment length preserved, tip falls under gravity
const pts = makeChain();
for (let s = 0; s < 60; s++) stepChain(pts);
const seg = Math.hypot(pts[7].x - pts[6].x, pts[7].y - pts[6].y);
assert.ok(Math.abs(seg - 0.5) < 0.05 && pts[7].y < 10);

// Face: angry brow down, blink closes eyes
assert.ok(faceState('angry', 1).brow < 0);
assert.ok(faceState('neutral', 0.05).eye < 0.1);

console.log('ALL TESTS PASS');
