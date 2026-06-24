import type { Athlete } from '../domain/athlete';
import { DISTANCE_METERS, type RaceDistance } from '../utils/constants';
import { clamp, gaussClamped, randomInt } from '../utils/random';

export type RacePhase = 'CONSERVE' | 'MAINTAIN' | 'ATTACK' | 'SPRINT';

export interface PhaseResult {
  phase: RacePhase;
  positionChange: number;
  energyUsed: number;
  desc: string;
}

export interface RaceOutcome {
  position: number;
  totalParticipants: number;
  time: string;
  prize: number;
  phases: PhaseResult[];
  log: string[];
  rankingPoints: number;
}

export const TOTAL_RUNNERS = 100;

const PHASE_COST: Record<RacePhase, number> = {
  CONSERVE: 5,
  MAINTAIN: 15,
  ATTACK: 25,
  SPRINT: 40,
};

const AI_PHASES: RacePhase[] = ['CONSERVE', 'MAINTAIN', 'MAINTAIN', 'ATTACK'];

function getBaseSeconds(distance: RaceDistance): number {
  const m = DISTANCE_METERS[distance];
  if (m <= 1000) return 3 * 60;
  if (m <= 3000) return 9 * 60;
  if (m <= 5000) return 14 * 60;
  if (m <= 10000) return 30 * 60;
  if (m <= 15000) return 47 * 60;
  if (m <= 21097) return 63 * 60;
  return 130 * 60;
}

function calcDistanceFactor(distance: RaceDistance): { enduranceWeight: number; speedWeight: number } {
  const m = DISTANCE_METERS[distance];
  if (m <= 1000) return { enduranceWeight: 0.2, speedWeight: 0.8 };
  if (m <= 3000) return { enduranceWeight: 0.4, speedWeight: 0.6 };
  if (m <= 5000) return { enduranceWeight: 0.5, speedWeight: 0.5 };
  if (m <= 10000) return { enduranceWeight: 0.65, speedWeight: 0.35 };
  if (m <= 15000) return { enduranceWeight: 0.7, speedWeight: 0.3 };
  if (m <= 21097) return { enduranceWeight: 0.75, speedWeight: 0.25 };
  return { enduranceWeight: 0.85, speedWeight: 0.15 };
}

function calcTime(athlete: Athlete, position: number, distance: RaceDistance): string {
  const baseSec = getBaseSeconds(distance);
  const df = calcDistanceFactor(distance);
  const speedFactor = athlete.speed / 100;
  const enduranceFactor = athlete.endurance / 100;
  const performance = (speedFactor * df.speedWeight + enduranceFactor * df.enduranceWeight);
  const posPenalty = (position - 1) / TOTAL_RUNNERS * baseSec * 0.1;
  const totalSec = Math.round(baseSec - performance * baseSec * 0.15 + posPenalty);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function calcPrize(position: number, distance: RaceDistance): number {
  const m = DISTANCE_METERS[distance];
  const multiplier = m <= 1000 ? 0.5 : m <= 3000 ? 0.7 : m <= 10000 ? 1 : m <= 21097 ? 1.5 : 2.5;
  if (position === 1) return Math.round(500 * multiplier);
  if (position === 2) return Math.round(300 * multiplier);
  if (position === 3) return Math.round(200 * multiplier);
  if (position <= 5) return Math.round(120 * multiplier);
  if (position <= 10) return Math.round(60 * multiplier);
  if (position <= 20) return Math.round(30 * multiplier);
  if (position <= 50) return Math.round(15 * multiplier);
  return Math.round(5 * multiplier);
}

function calcRankingPoints(position: number, distance: RaceDistance): number {
  const m = DISTANCE_METERS[distance];
  const prestigeMul = m <= 1000 ? 0.8 : m <= 3000 ? 0.9 : m <= 10000 ? 1.0 : m <= 21097 ? 1.2 : 1.5;
  return Math.max(0, Math.round((100 - position) * prestigeMul));
}

export function generateAIField(power: number): { power: number }[] {
  const field: { power: number }[] = [];
  for (let i = 0; i < TOTAL_RUNNERS - 1; i++) {
    const noise = gaussClamped(power * (0.5 + Math.random() * 0.5), power * 0.15, power * 0.05, power * 1.5);
    field.push({ power: noise });
  }
  return field;
}

/** Solo time trial for diagnostic tests (1K/3K) */
export function testRace(athlete: Athlete, distance: RaceDistance): { time: string; seconds: number } {
  const baseSec = getBaseSeconds(distance);
  const df = calcDistanceFactor(distance);
  const speedFactor = athlete.speed / 100;
  const enduranceFactor = athlete.endurance / 100;
  const performance = (speedFactor * df.speedWeight + enduranceFactor * df.enduranceWeight);
  const totalSec = Math.round(baseSec - performance * baseSec * 0.12);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return { time: `${mins}:${String(secs).padStart(2, '0')}`, seconds: totalSec };
}

export function simulateRace(
  athlete: Athlete,
  playerPhases: RacePhase[],
  distance: RaceDistance = '5K',
): RaceOutcome {
  const log: string[] = [];
  const phaseResults: PhaseResult[] = [];
  let energy = 100;

  const df = calcDistanceFactor(distance);
  const basePower = (athlete.speed * df.speedWeight + athlete.endurance * df.enduranceWeight + athlete.vo2max * 0.3) / 100;
  const formMod = athlete.form / 100;
  const fatiguePenalty = athlete.fatigue / 100;

  // Distance experience: more races in this distance = better energy management
  const distExp = athlete.distanceExp?.[distance] ?? 0;
  const expMod = 1 + Math.min(distExp, 20) * 0.02; // max +40% at 20+ races in same distance

  const playerPower = basePower * formMod * (1 - fatiguePenalty * 0.3) * expMod;

  // Generate AI field with varying abilities
  const aiField = generateAIField(playerPower);

  // Initial position: where the player ranks among the field
  const allPowers = aiField.map(r => r.power);
  allPowers.push(playerPower);
  allPowers.sort((a, b) => b - a);
  let position = allPowers.indexOf(playerPower) + 1;
  position = clamp(position, 1, TOTAL_RUNNERS);

  log.push(`Salida: posición #${position} de ${TOTAL_RUNNERS}`);

  for (let i = 0; i < 4; i++) {
    const choice = playerPhases[i] ?? 'MAINTAIN';
    const aiChoice = AI_PHASES[i];

    if (choice === 'SPRINT' && i < 3) {
      phaseResults.push({ phase: choice, positionChange: 0, energyUsed: 0, desc: 'Sprint solo disponible en la última fase' });
      log.push(`Fase ${i + 1}: Sprint no disponible aún`);
      continue;
    }

    const cost = PHASE_COST[choice];
    energy -= cost;

    const playerEffort = (choice === 'CONSERVE' ? 0.6 : choice === 'MAINTAIN' ? 1.0 : choice === 'ATTACK' ? 1.4 : 1.8);
    const aiEffort = (aiChoice === 'CONSERVE' ? 0.7 : aiChoice === 'MAINTAIN' ? 1.0 : 1.3);

    // Distance experience reduces energy penalty (better pacing)
    const energyPenalty = (100 - energy) / (300 + distExp * 5);
    const phasePlayerPower = playerEffort * playerPower * (1 - energyPenalty);
    const phaseAIPower = aiEffort * (0.4 + Math.random() * 0.4);
    const diff = phasePlayerPower - phaseAIPower;

    let change = 0;
    let desc = '';

    if (diff > 0.08) {
      change = -(Math.floor(Math.random() * 3) + 1);
      desc = 'Ganaste posiciones';
    } else if (diff < -0.08) {
      change = Math.floor(Math.random() * 3) + 1;
      desc = 'Perdiste posiciones';
    } else {
      desc = 'Mantuviste el ritmo';
    }

    position = clamp(position + change, 1, TOTAL_RUNNERS);

    phaseResults.push({ phase: choice, positionChange: -change, energyUsed: cost, desc });
    log.push(`Fase ${i + 1}: ${choice} → ${desc} (Posición: ${position}/${TOTAL_RUNNERS})`);
  }

  return {
    position,
    totalParticipants: TOTAL_RUNNERS,
    time: calcTime(athlete, position, distance),
    prize: calcPrize(position, distance),
    rankingPoints: calcRankingPoints(position, distance),
    phases: phaseResults,
    log,
  };
}
