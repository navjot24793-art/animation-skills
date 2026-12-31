# Walk Cycle

- Swing the hips in opposite phase: `hipL = -amp·sin(phase)`, `hipR = -amp·sin(phase + π)`. One leg forward, one back, clearly readable.
- Bend the knee during swing-through and keep it straighter in stance: `knee = 0.12 + amp·1.05·max(0, cos(angle + 0.35))`.
- Compensate at the ankle, keep root bob small, and keep planted feet feeling fixed to the ground — no floating, no skating.
- Arms swing opposite to the same-side leg.
- Variants: a dash uses a faster phase and larger amplitude; a heavy character uses a slower phase and smaller amplitude; a sled pose keeps legs bent forward with alternating pushes, a lean, and snow spray so the slide reads.
- Apply the walk pose **after** any idle/stand IK pass, otherwise the IK pass resets the legs.
- Travelling shots must actually move the character through the world (with a tracking camera), not walk on the spot.
