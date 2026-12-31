# Animation Skills

Small, dependency-free procedural animation helpers and production notes for code-rendered 3D shorts.

This project collects practical techniques for animating characters without motion-capture clips: joint rigs, walk cycles, fight beats, tornado effects, cloth chains, foot planting, facial states, and safe camera framing.

## What's inside

- `docs/character-rig.md` — pivot-based joint hierarchy, grounding, idle/attack/kneel motion
- `docs/fight-choreography.md` — opposing staging, anticipation → strike → impact → recoil
- `docs/walk-cycle.md` — opposite-phase legs, knee timing, dash and sled variants
- `docs/tornado-vfx.md` — funnel profile, spin falloff, debris and shrink-out
- `docs/cinematic-polish.md` — two-bone IK, verlet cloth, facial states, glow and camera FOV
- `examples/` — small original JavaScript helpers you can copy into a Three.js or canvas project
- `tests/` — plain Node checks for the math (no dependencies)

## Quick start

```bash
node tests/run-all.js
```

No install step is required. Node 18+ is enough for the tests. The examples are plain ES modules / functions and do not depend on any animation library; adapt the returned joint angles to your own scene graph.

## Principles

1. **Grounded first** — feet stay planted; bob comes from knees and hips, not from lifting the root.
2. **Readable staging** — opponents face each other in 3/4 view, faces visible, impact near frame centre.
3. **Anticipation sells the hit** — wind up, strike fast, flash/shake on contact, knock back, settle.
4. **Camera safety** — check camera height and subject margins with math before rendering.
5. **Test stills before a full render** — verify key frames first, then render the whole shot.

## Contributing

Issues and pull requests are welcome. Please keep examples dependency-free and add a small test for any new math helper.

## License

MIT — see [LICENSE](LICENSE).
