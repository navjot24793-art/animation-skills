// Facial expression states: { brow, eye, mouth, curve } with blinking.
const STATES = {
  neutral: [0, 1, 0.1, 0],
  angry: [-0.8, 0.7, 0.4, -0.5],
  scared: [0.8, 1.3, 0.7, -0.3],
  smile: [0.2, 0.9, 0.3, 0.9],
  sad: [0.5, 0.6, 0.2, -0.7],
};
export function faceState(name, t) {
  const v = STATES[name] || STATES.neutral;
  const blink = t % 3 < 0.12 ? 0.05 : 1;
  return { brow: v[0], eye: v[1] * blink, mouth: v[2], curve: v[3] };
}
