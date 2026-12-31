// Camera-height safety check so a shot never sinks below the ground.
export function cameraHeight(anchorY, distance, pitch, screenY = 0.51, fovDeg = 50) {
  return anchorY - distance * Math.sin(pitch)
    + (screenY - 0.5) * 2 * Math.tan((fovDeg * Math.PI) / 360) * distance;
}
export function fovForSubject(height, fill, distance) {
  return (2 * Math.atan(height / fill / 2 / distance) * 180) / Math.PI;
}
