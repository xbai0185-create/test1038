export interface RngStep {
  value: number; // [0, 1)
  nextState: number;
}

export function hashStringToSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 123456789;
}

export function nextRand(state: number): RngStep {
  let t = (state + 0x6d2b79f5) | 0;
  const nextState = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextState };
}

export function randInt(state: number, min: number, max: number): { value: number; nextState: number } {
  const step = nextRand(state);
  const value = min + Math.floor(step.value * (max - min + 1));
  return { value, nextState: step.nextState };
}

export function randChoice<T>(state: number, list: readonly T[]): { value: T; nextState: number } {
  const step = randInt(state, 0, list.length - 1);
  return { value: list[step.value], nextState: step.nextState };
}

export function getTodaySeedString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
