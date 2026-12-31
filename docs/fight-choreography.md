# Fight Choreography

## Staging

- Put opponents on opposite sides of the frame (heroes left, villain right), never in one line like a team photo.
- Turn each fighter 3/4 toward the opponent so the profile of the fight reads and faces stay visible.
- Leave a gap in the middle so a lunge or dash has visible travel; keep the impact point near frame centre.
- Use a side-on camera and verify its height with math (see `examples/camera.js`) so it never sinks below the ground plane.

## Beat structure

Every hit follows the same five beats:

1. **Anticipation** — wind up / crouch back, 0.3–0.5 s.
2. **Strike** — fast lunge or dash, 0.15–0.25 s.
3. **Impact** — spark/flash at the contact point, small camera kick, speed lines.
4. **Recoil** — defender slides back, attacker recoils.
5. **Settle** — hold the pose so the audience can read the result.

Two hits per shot with a short recovery between them gives a clear rhythm. A shield block reads best when the first hit is stopped cleanly and only the second hit cracks the shield. End a defeat with the villain kneeling on their side of the frame and the heroes standing opposite, so the win is unambiguous.

## Camera safety

- Clamp pitch and keep the anchor high enough that camera height stays safely above ground for every shot.
- Give each shot its own safe camera instead of interpolating through the ground between shots.
- Keep impact kicks small (0.3–0.5 units) and return to a stable frame.
