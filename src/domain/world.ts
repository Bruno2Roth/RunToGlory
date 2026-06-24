import type { Archetype } from './genetics';
import { generateGenetics } from './genetics';
import { COUNTRIES } from './country';
import { getMaleNames, getFemaleNames, getSurnames } from './names';
import { pick, clamp, gaussClamped, nextId, randomInt } from '../utils/random';
import type { RaceDistance } from '../utils/constants';
import { DISTANCE_METERS } from '../utils/constants';
import { getDominantDistance } from './genetics';

export interface WorldRunner {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  countryId: number;
  archetype: Archetype;

  speed: number;
  endurance: number;
  vo2max: number;
  threshold: number;
  economy: number;
  strength: number;
  recovery: number;

  geneticSpeed: number;
  geneticEndurance: number;
  geneticVo2max: number;
  geneticThreshold: number;
  geneticEconomy: number;
  geneticStrength: number;
  geneticRecovery: number;

  fatigue: number;
  form: number;
  motivation: number;

  talent: number;
  potential: number;
  specialization: string;

  totalRaces: number;
  wins: number;
  podiums: number;
  rankingPoints: number;

  injuryDays: number;
  isLegend: boolean;
  retired: boolean;
  createdAt: number;
  bestPerformance: number;
}

export interface WorldRecordEntry {
  distance: string;
  holderName: string;
  holderCountryId: number;
  holderId: number;
  time: string;
  seconds: number;
  year: number;
}

export const MAJOR_RACES = [
  { name: 'Maratón de Tokio', distance: 'MARATHON' as RaceDistance, month: 3, countryId: 11, prestige: 97 },
  { name: 'Maratón de Boston', distance: 'MARATHON' as RaceDistance, month: 4, countryId: 4, prestige: 100 },
  { name: 'Maratón de Londres', distance: 'MARATHON' as RaceDistance, month: 4, countryId: 10, prestige: 100 },
  { name: 'Maratón de Berlín', distance: 'MARATHON' as RaceDistance, month: 9, countryId: 9, prestige: 100 },
  { name: 'Maratón de Chicago', distance: 'MARATHON' as RaceDistance, month: 10, countryId: 4, prestige: 98 },
  { name: 'Maratón de Nueva York', distance: 'MARATHON' as RaceDistance, month: 11, countryId: 4, prestige: 99 },
  { name: 'Maratón de Sídney', distance: 'MARATHON' as RaceDistance, month: 8, countryId: 12, prestige: 85 },
] as const;

export function generateWorldRunner(createdAtDay: number): WorldRunner {
  const isMale = Math.random() > 0.5;
  const country = pick(COUNTRIES);
  const cid = country.id;
  const namePool = isMale ? getMaleNames(cid) : getFemaleNames(cid);
  const firstName = pick(namePool);
  const lastName = pick(getSurnames(cid));
  const age = randomInt(16, 38);
  const gen = generateGenetics();

  const progress = 0.3 + Math.random() * 0.5;
  const cappedAge = Math.min(age, 30);
  const ageProgress = cappedAge < 23 ? progress * 0.8 : cappedAge <= 30 ? progress : progress * 0.6;

  const talent = Math.round(gaussClamped(50, 20, 20, 100));
  const potential = Math.round(gaussClamped(60, 20, 30, 100));

  return {
    id: nextId(),
    firstName,
    lastName,
    age,
    countryId: cid,
    archetype: gen.archetype,

    speed: clamp(Math.round(gen.geneticSpeed * ageProgress), 5, gen.geneticSpeed),
    endurance: clamp(Math.round(gen.geneticEndurance * ageProgress), 5, gen.geneticEndurance),
    vo2max: clamp(Math.round(gen.geneticVo2max * ageProgress), 5, gen.geneticVo2max),
    threshold: clamp(Math.round(gen.geneticThreshold * ageProgress), 5, gen.geneticThreshold),
    economy: clamp(Math.round(gen.geneticEconomy * ageProgress), 5, gen.geneticEconomy),
    strength: clamp(Math.round(gen.geneticStrength * ageProgress), 5, gen.geneticStrength),
    recovery: clamp(Math.round(gen.geneticRecovery * ageProgress), 5, gen.geneticRecovery),

    geneticSpeed: gen.geneticSpeed,
    geneticEndurance: gen.geneticEndurance,
    geneticVo2max: gen.geneticVo2max,
    geneticThreshold: gen.geneticThreshold,
    geneticEconomy: gen.geneticEconomy,
    geneticStrength: gen.geneticStrength,
    geneticRecovery: gen.geneticRecovery,

    fatigue: randomInt(5, 40),
    form: randomInt(40, 80),
    motivation: randomInt(40, 90),

    talent,
    potential,
    specialization: getDominantDistance(gen),

    totalRaces: randomInt(0, 60),
    wins: 0,
    podiums: 0,
    rankingPoints: randomInt(0, 5000),

    injuryDays: 0,
    isLegend: false,
    retired: false,
    createdAt: createdAtDay,
    bestPerformance: 0,
  };
}

export function calcRunnerPerformance(runner: WorldRunner, distance: RaceDistance): number {
  const m = DISTANCE_METERS[distance];
  const enduranceW = m <= 3000 ? 0.2 : m <= 5000 ? 0.35 : m <= 10000 ? 0.5 : m <= 21097 ? 0.65 : 0.8;
  const speedW = 1 - enduranceW;

  const base = (
    runner.speed * speedW +
    runner.endurance * enduranceW +
    runner.vo2max * 0.3 +
    runner.threshold * 0.2 +
    runner.economy * 0.1
  ) / 100;

  const formFactor = runner.form / 100;
  const fatiguePenalty = 1 - (runner.fatigue / 200);
  const motivationFactor = 0.5 + runner.motivation / 200;

  return base * formFactor * fatiguePenalty * motivationFactor;
}
