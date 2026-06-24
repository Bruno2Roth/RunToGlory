import { gaussClamped, weightedRandom } from '../utils/random';

export const ARCHETYPES = ['SPEED', 'ENDURANCE', 'BALANCED', 'TALENTED', 'GRINDER', 'FRAGILE'] as const;
export type Archetype = (typeof ARCHETYPES)[number];

export interface Genetics {
  geneticSpeed: number;
  geneticEndurance: number;
  geneticVo2max: number;
  geneticThreshold: number;
  geneticEconomy: number;
  geneticStrength: number;
  geneticRecovery: number;
  injuryRisk: number;
  archetype: Archetype;
}

interface Profile {
  weight: number;
  speed: [number, number];
  endurance: [number, number];
  vo2max: [number, number];
  threshold: [number, number];
  economy: [number, number];
  strength: [number, number];
  recovery: [number, number];
  injuryRisk: [number, number];
}

const PROFILES: Record<Archetype, Profile> = {
  SPEED: {
    weight: 20,
    speed: [85, 8], endurance: [40, 10], vo2max: [55, 8], threshold: [50, 8],
    economy: [50, 8], strength: [65, 8], recovery: [55, 10], injuryRisk: [50, 12],
  },
  ENDURANCE: {
    weight: 20,
    speed: [40, 10], endurance: [88, 7], vo2max: [82, 8], threshold: [75, 8],
    economy: [75, 8], strength: [45, 8], recovery: [60, 10], injuryRisk: [55, 10],
  },
  BALANCED: {
    weight: 30,
    speed: [60, 10], endurance: [65, 10], vo2max: [65, 10], threshold: [60, 10],
    economy: [60, 10], strength: [55, 10], recovery: [55, 10], injuryRisk: [55, 10],
  },
  TALENTED: {
    weight: 10,
    speed: [75, 10], endurance: [75, 10], vo2max: [80, 8], threshold: [75, 8],
    economy: [75, 8], strength: [70, 8], recovery: [60, 10], injuryRisk: [50, 12],
  },
  GRINDER: {
    weight: 12,
    speed: [50, 8], endurance: [55, 8], vo2max: [55, 8], threshold: [50, 8],
    economy: [50, 8], strength: [50, 8], recovery: [60, 8], injuryRisk: [65, 8],
  },
  FRAGILE: {
    weight: 8,
    speed: [75, 8], endurance: [70, 8], vo2max: [75, 8], threshold: [70, 8],
    economy: [70, 8], strength: [60, 8], recovery: [45, 8], injuryRisk: [20, 8],
  },
};

function roll(p: [number, number], lo = 5, hi = 99): number {
  return gaussClamped(p[0], p[1], lo, hi);
}

export function generateGenetics(archetype?: Archetype): Genetics {
  const actual = archetype ?? ARCHETYPES[weightedRandom(ARCHETYPES.map(a => PROFILES[a].weight))];
  const p = PROFILES[actual];

  const g: Genetics = {
    geneticSpeed: roll(p.speed),
    geneticEndurance: roll(p.endurance),
    geneticVo2max: roll(p.vo2max),
    geneticThreshold: roll(p.threshold),
    geneticEconomy: roll(p.economy),
    geneticStrength: roll(p.strength),
    geneticRecovery: roll(p.recovery),
    injuryRisk: 100 - roll(p.injuryRisk),
    archetype: actual,
  };

  const sum = g.geneticSpeed + g.geneticEndurance;
  if (sum > 170) {
    const excess = sum - 170;
    const ratio = g.geneticSpeed / sum;
    g.geneticSpeed = Math.round(g.geneticSpeed - excess * ratio);
    g.geneticEndurance = Math.round(g.geneticEndurance - excess * (1 - ratio));
  }

  return g;
}

export function getDominantDistance(g: Genetics): string {
  const r = g.geneticEndurance / (g.geneticSpeed || 1);
  if (r > 1.8) return 'MARATHON';
  if (r > 1.4) return '21K';
  if (r > 1.1) return '10K';
  if (r > 0.8) return '5K';
  if (r > 0.5) return '3K';
  return '1K';
}
