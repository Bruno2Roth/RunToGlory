import type { Athlete } from '../domain/athlete';
import type { Injury } from '../domain/injury';
import { INJURY_NAMES } from '../domain/injury';
import { pick, randomInt, nextId } from './random';

function calcInjuryRisk(athlete: Athlete, fatigueCost: number): number {
  const baseRisk = athlete.injuryRisk / 100;
  const fatigueMod = athlete.fatigue / 100;
  const formMod = 1 - athlete.form / 200;
  const intensityMod = fatigueCost / 50;
  return baseRisk * fatigueMod * formMod * intensityMod;
}

export function tryGenerateInjury(athlete: Athlete, fatigueCost: number): Injury | null {
  const risk = calcInjuryRisk(athlete, fatigueCost);
  if (Math.random() > risk) return null;

  const severity = fatigueCost > 35 ? pick([1, 2, 2, 3] as const) : pick([1, 1, 2] as const);
  const daysMap = { 1: randomInt(2, 5), 2: randomInt(7, 14), 3: randomInt(20, 45) };

  return {
    id: nextId(),
    athleteId: athlete.id,
    name: pick([...INJURY_NAMES]),
    severity,
    daysRemaining: daysMap[severity],
    createdAt: new Date().toISOString(),
  };
}
