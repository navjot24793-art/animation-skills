# Tornado VFX

Build the funnel as one continuous surface, not stacked rings:

- **Profile:** narrow at the ground, flaring toward the top — for example `radius(h) = base + flare·h^1.6` where `h` is normalised height.
- **Spin:** faster near the base, slower aloft — `spin(h) = top + (1 - h)·extra`.
- **Shells:** 2–3 nested translucent shells with spiral arms scrolling upward sell the rotation better than a single cone.
- **Debris:** particles spiral up inside the funnel; add a dust skirt at the base and a soft wall cloud at the top.
- **Sway:** bend the spine slightly with a lag so the top trails the base.
- **Staging:** keep the tornado behind the subject and offset to one side so it never swallows the characters or the frame.
- **Destruction beat:** on the finishing hit, shrink the funnel quickly (scale toward ~0.3) with a wobble, then remove it — the collapse should read as caused by the hit.
