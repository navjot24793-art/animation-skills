# Character Rig

Build each character from nested pivot groups. Meshes are offset from their pivot, so rotating a joint moves the limb naturally instead of tearing it away from the body.

```text
root (ground, y = 0)
 └ hips
    ├ spine → chest → neck → head
    │              ├ shoulderL → elbowL → wristL
    │              └ shoulderR → elbowR → wristR
    ├ hipL → kneeL → ankleL → toeL
    └ hipR → kneeR → ankleR → toeR
```

## Rules

- Name every joint (`hero.elbowR`, `villain.wingL`) so timeline cues stay readable.
- Store rest rotations; express every pose as a delta from rest.
- Rotate joints, never translate limbs apart.
- Keep the root at ground height. Bob comes from knee/hip compression so feet stay planted.
- Keep faces toward camera or in 3/4 view during dialogue; avoid back-to-camera staging.
- Keep subjects inside a safe frame margin (roughly x 0.15–0.85, head below the top 8%).

## Procedural motions

- **Idle:** chest breathing `sin(t·1.6)·0.02`, head micro-turn, slow weight shift, cloth/hair flutter with per-segment phase.
- **Attack:** anticipation (wind back ~120 ms, ease-out) → strike (~80 ms, ease-in) → overshoot and settle (ease-out-back).
- **Shield block:** raise the shield to front 3/4 with the face still visible; on the crack beat add a decaying shake, crack lines scaling in from the impact point, a flinch, then a braced pose.
- **Kneel / defeat:** hips drop with knee fold over ~0.6 s, torso pitches forward, head bows, wings/cape droop. Stage it so no other character blocks the view.
- **Blink:** eyelid scale 1 → 0.08 → 1 in about 180 ms. Reset eye rotation at the start of every shot so state never leaks between shots.

## Timeline

A timeline is a list of cues `{ t, target, property, from, to, duration, ease }` evaluated each frame. Useful eases: ease-out for entries, ease-in for falls, back-out for pops, sine in-out for idle loops. Put the camera on its own track: slow push-in, small pan to follow, settle before dialogue.
