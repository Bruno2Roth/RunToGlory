import type { Genetics } from './genetics';
import { generateGenetics } from './genetics';
import type { Injury } from './injury';
import { COUNTRIES } from './country';
import { INITIAL_CLUBS } from './club';
import { getMaleNames, getFemaleNames, getSurnames } from './names';
import { pick, clamp, gaussClamped, nextId, randomInt } from '../utils/random';
import { AGE, ATTRIBUTE, FATIGUE, FORM, MONEY, RACE_DISTANCES, type RaceDistance } from '../utils/constants';

export interface Athlete {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  countryId: number;
  clubId: number | null;

  speed: number;
  endurance: number;
  vo2max: number;
  threshold: number;
  economy: number;
  strength: number;
  recovery: number;

  discipline: number;
  motivation: number;
  confidence: number;
  raceIq: number;

  fatigue: number;
  form: number;

  money: number;
  popularity: number;
  prestige: number;

  geneticSpeed: number;
  geneticEndurance: number;
  geneticVo2max: number;
  geneticThreshold: number;
  geneticEconomy: number;
  geneticStrength: number;
  geneticRecovery: number;

  injuryRisk: number;
  retired: boolean;
  createdAt: string;

  archetype: string;

  totalRaces: number;
  totalEarnings: number;
  wins: number;
  podiums: number;
  experience: number;
  worldRank: number;
  nationalRank: number;
  rankingPoints: number;
  clubJoinedAt: string;
  clubSalary: number;
  totalSalaryEarned: number;
  lastInjuryCheckDay: number;
  currentInjury: Injury | null;
  distanceExp: Record<RaceDistance, number>;
}

function initAttrs(gen: Genetics): {
  speed: number; endurance: number; vo2max: number; threshold: number;
  economy: number; strength: number; recovery: number;
} {
  const progress = 0.03 + Math.random() * 0.08;
  return {
    speed: Math.round(gen.geneticSpeed * progress),
    endurance: Math.round(gen.geneticEndurance * progress),
    vo2max: Math.round(gen.geneticVo2max * progress),
    threshold: Math.round(gen.geneticThreshold * progress),
    economy: Math.round(gen.geneticEconomy * progress),
    strength: Math.round(gen.geneticStrength * progress),
    recovery: Math.round(gen.geneticRecovery * progress),
  };
}

export function createAthlete(
  age: number = AGE.CAREER_START,
  countryId?: number,
  genetics?: Genetics
): Athlete {
  const gen = genetics ?? generateGenetics();
  const cid = countryId ?? pick(COUNTRIES).id;
  const isMale = Math.random() > 0.5;
  const namePool = isMale ? getMaleNames(cid) : getFemaleNames(cid);
  const firstName = pick(namePool);
  const lastName = pick(getSurnames(cid));
  const baseAttrs = initAttrs(gen);
  const mentalBase = gaussClamped(50, 15, 10, 95);

  const possibleClubs = INITIAL_CLUBS.filter(c => c.countryId === cid);
  const chosen = possibleClubs.length > 0 ? pick(possibleClubs) : pick(INITIAL_CLUBS);
  const clubIndex = INITIAL_CLUBS.indexOf(chosen);
  const clubId = clubIndex + 1;

  return {
    id: nextId(),
    firstName,
    lastName,
    age,
    countryId: cid,
    clubId,

    speed: clamp(baseAttrs.speed, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    endurance: clamp(baseAttrs.endurance, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    vo2max: clamp(baseAttrs.vo2max, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    threshold: clamp(baseAttrs.threshold, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    economy: clamp(baseAttrs.economy, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    strength: clamp(baseAttrs.strength, ATTRIBUTE.MIN, ATTRIBUTE.MAX),
    recovery: clamp(baseAttrs.recovery, ATTRIBUTE.MIN, ATTRIBUTE.MAX),

    discipline: clamp(Math.round(gen.geneticRecovery * 0.6 + mentalBase * 0.4), 0, 100),
    motivation: clamp(Math.round(mentalBase + 10), 0, 100),
    confidence: clamp(Math.round(mentalBase), 0, 100),
    raceIq: clamp(Math.round(gaussClamped(35, 12, 5, 95)), 0, 100),

    fatigue: FATIGUE.START,
    form: FORM.START,

    money: MONEY.START,
    popularity: 0,
    prestige: 0,

    geneticSpeed: gen.geneticSpeed,
    geneticEndurance: gen.geneticEndurance,
    geneticVo2max: gen.geneticVo2max,
    geneticThreshold: gen.geneticThreshold,
    geneticEconomy: gen.geneticEconomy,
    geneticStrength: gen.geneticStrength,
    geneticRecovery: gen.geneticRecovery,

    injuryRisk: gen.injuryRisk,
    retired: false,
    createdAt: new Date().toISOString(),

    archetype: gen.archetype,
    totalRaces: 0,
    totalEarnings: 0,
    wins: 0,
    podiums: 0,
    experience: 0,
    worldRank: 9999,
    nationalRank: randomInt(500, 1000),
    rankingPoints: 0,
    clubJoinedAt: new Date().toISOString(),
    clubSalary: Math.round(INITIAL_CLUBS[clubIndex].prestige * 3 + INITIAL_CLUBS[clubIndex].budget * 0.005),
    totalSalaryEarned: 0,
    lastInjuryCheckDay: 0,
    currentInjury: null,
    distanceExp: Object.fromEntries(RACE_DISTANCES.map(d => [d, 0])) as Record<RaceDistance, number>,
  };
}

export function getAgeCategory(age: number): 'YOUNG' | 'PEAK' | 'DECLINE' | 'MASTER' {
  if (age <= AGE.YOUNG_MAX) return 'YOUNG';
  if (age <= AGE.PEAK_END) return 'PEAK';
  if (age <= AGE.DECLINE_END) return 'DECLINE';
  return 'MASTER';
}
