# Cinematic Polish

## Foot planting (two-bone IK)

Solve hip → knee → foot with the foot target planted on the ground or sled. Clamp reach to `l1 + l2 - ε` and keep the knee forward. A planted foot stays world-fixed during stance, which removes floating and skating. See `examples/ik.js`.

## Cloth chains (verlet)

Model scarves, capes, braids and hems as particle chains pinned at the neck or shoulder: gravity + wind, damping around 0.98, and a few constraint iterations to keep segment length fixed. See `examples/verlet.js`.

## Facial states

Drive the face from parameters `{ brow, eye, mouth, curve }` with named states (neutral, angry, scared, smile, sad). Blend between states over ~150 ms and blink every few seconds. See `examples/face.js`.

## Glow without a post chain

Use emissive materials plus additive halo sprites with an exponential falloff (`exp(-d·4)`) for glowing props, cracks and eyes. A radial-gradient vignette and slight saturation grade finish the frame cheaply.

## Camera lens

Choose FOV from subject size, frame fill and distance: `fov = 2·atan((height / fill / 2) / distance)`. Push in slowly, punch the FOV briefly on speed/flight beats, and keep faces lit from the camera side with a warm key and cool fill. Add a contact shadow under planted feet.
