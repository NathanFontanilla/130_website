export const BLOCH_ACCENT = "#e8590c";

export type BlochPoint = [number, number, number];

/** Bloch vector (x, y, z) for pure state |ψ⟩ with polar angle θ and azimuth φ. */
export function blochVector(theta: number, phi: number): BlochPoint {
  const sinTheta = Math.sin(theta);
  return [sinTheta * Math.cos(phi), sinTheta * Math.sin(phi), Math.cos(theta)];
}

export function formatRadians(radians: number, digits = 2): string {
  return radians.toFixed(digits);
}

export function formatPiMultiple(radians: number): string {
  const overPi = radians / Math.PI;
  if (Math.abs(overPi) < 0.001) return "0";
  if (Math.abs(overPi - 1) < 0.001) return "π";
  if (Math.abs(overPi + 1) < 0.001) return "−π";
  if (Math.abs(overPi - 0.5) < 0.001) return "π/2";
  if (Math.abs(overPi + 0.5) < 0.001) return "−π/2";
  return `${overPi.toFixed(2)}π`;
}

export function distanceBetween(a: BlochPoint, b: BlochPoint): number {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function appendTrailPoint(
  trail: BlochPoint[],
  point: BlochPoint,
  minDistance = 0.025,
): BlochPoint[] {
  if (trail.length === 0) {
    return [point];
  }

  const last = trail[trail.length - 1];
  if (distanceBetween(last, point) < minDistance) {
    return trail;
  }

  return [...trail, point];
}

/** Append while moving forward; pop while moving backward along the existing trail. */
export function updateTrailPoint(
  trail: BlochPoint[],
  point: BlochPoint,
  minDistance = 0.025,
): BlochPoint[] {
  if (trail.length === 0) {
    return [point];
  }

  const last = trail[trail.length - 1];
  if (distanceBetween(last, point) < minDistance) {
    return trail;
  }

  if (trail.length > 1) {
    const previous = trail[trail.length - 2];
    if (distanceBetween(previous, point) < minDistance) {
      return trail.slice(0, -1);
    }
  }

  for (let index = trail.length - 2; index >= 0; index -= 1) {
    if (distanceBetween(trail[index], point) < minDistance) {
      return trail.slice(0, index + 1);
    }
  }

  return [...trail, point];
}
