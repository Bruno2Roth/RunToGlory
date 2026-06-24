export function random(): number {
  return Math.random();
}

export function randomInt(min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

export function randomFloat(min: number, max: number): number {
  return random() * (max - min) + min;
}

export function pick<T>(array: readonly T[]): T {
  return array[randomInt(0, array.length - 1)];
}

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function weightedRandom(weights: number[]): number {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return weights.length - 1;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function gaussRandom(mean: number, std: number): number {
  const u1 = random();
  const u2 = random();
  return mean + Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * std;
}

export function gaussClamped(mean: number, std: number, min: number, max: number): number {
  return clamp(Math.round(gaussRandom(mean, std)), min, max);
}

let _nextId = 1;
export function nextId(): number {
  return _nextId++;
}

export function resetIdCounter(value = 1): void {
  _nextId = value;
}
