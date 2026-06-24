import type { RaceDistance } from '../utils/constants';
import type { Athlete } from './athlete';

export interface UnlockRequirement {
  label: string;
  check: (athlete: Athlete, stats: UnlockStats) => boolean;
}

export interface UnlockStats {
  completedRaces: Record<RaceDistance, number>;
  weeklyMileage: number;
  weeksAtMileage: number;
  totalDaysPlayed: number;
}

export const DISTANCE_UNLOCKS: Partial<Record<RaceDistance, UnlockRequirement[]>> = {
  '10K': [
    { label: 'Edad 17+', check: (a) => a.age >= 17 },
    { label: '50 km semanales × 4 semanas', check: (_, s) => s.weeksAtMileage >= 4 && s.weeklyMileage >= 50 },
  ],
  '15K': [
    { label: 'Completar 3 carreras de 10K', check: (_, s) => (s.completedRaces['10K'] ?? 0) >= 3 },
  ],
  '21K': [
    { label: 'Edad 18+', check: (a) => a.age >= 18 },
    { label: 'Completar un fondo de 16 km', check: (_, s) => (s.completedRaces['15K'] ?? 0) >= 1 || (s.completedRaces['10K'] ?? 0) >= 5 },
    { label: 'Prestigio 50+', check: (a) => a.prestige >= 50 },
  ],
  'MARATHON': [
    { label: 'Edad 20+', check: (a) => a.age >= 20 },
    { label: 'Completar un fondo de 30 km', check: (_, s) => (s.completedRaces['21K'] ?? 0) >= 2 || (s.completedRaces['15K'] ?? 0) >= 5 },
    { label: 'Prestigio 200+', check: (a) => a.prestige >= 200 },
  ],
};

export function isDistanceUnlocked(
  distance: RaceDistance,
  athlete: Athlete,
  stats: UnlockStats,
): boolean {
  const reqs = DISTANCE_UNLOCKS[distance];
  if (!reqs || reqs.length === 0) return true;
  return reqs.every(r => r.check(athlete, stats));
}

export function getLockedRequirements(
  distance: RaceDistance,
  athlete: Athlete,
  stats: UnlockStats,
): string[] {
  const reqs = DISTANCE_UNLOCKS[distance];
  if (!reqs) return [];
  return reqs
    .filter(r => !r.check(athlete, stats))
    .map(r => `🔒 ${r.label}`);
}
