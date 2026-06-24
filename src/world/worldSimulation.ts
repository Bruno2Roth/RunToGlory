import type { WorldRunner, WorldRecordEntry } from '../domain/world';
import { generateWorldRunner, MAJOR_RACES, calcRunnerPerformance } from '../domain/world';
import type { RaceDistance } from '../utils/constants';
import { DISTANCE_METERS } from '../utils/constants';
import { clamp, randomInt, pick } from '../utils/random';
import { COUNTRIES } from '../domain/country';
import type { NewsItem } from '../domain/news';
import { getMaleNames, getSurnames } from '../domain/names';

export interface WorldState {
  runners: WorldRunner[];
  worldRecords: WorldRecordEntry[];
  totalDays: number;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function estimateRaceTime(runner: WorldRunner, distance: RaceDistance): number {
  const perf = calcRunnerPerformance(runner, distance);
  const baseMeters = DISTANCE_METERS[distance];
  const timePerMeter = 3.2 - perf * 1.2;
  const baseSeconds = baseMeters * timePerMeter;
  const variation = 0.97 + Math.random() * 0.06;
  return Math.round(baseSeconds * variation);
}

function simulateRunnerDay(runner: WorldRunner, day: number): { changed: boolean; news: string | null } {
  if (runner.retired) return { changed: false, news: null };

  // Age effects
  const age = runner.age;

  // Training gain - simple
  const gainMul = age < 23 ? 1.4 : age <= 30 ? 1.0 : age <= 35 ? 0.6 : age <= 40 ? 0.3 : 0.1;
  if (Math.random() < 0.3 && runner.injuryDays === 0) {
    runner.speed = clamp(runner.speed + (Math.random() * 0.03 * gainMul), 0, runner.geneticSpeed);
    runner.endurance = clamp(runner.endurance + (Math.random() * 0.04 * gainMul), 0, runner.geneticEndurance);
    runner.vo2max = clamp(runner.vo2max + (Math.random() * 0.04 * gainMul), 0, runner.geneticVo2max);
    runner.threshold = clamp(runner.threshold + (Math.random() * 0.03 * gainMul), 0, runner.geneticThreshold);
    runner.fatigue = clamp(runner.fatigue + randomInt(1, 4), 0, 100);
  }

  // Fatigue recovery
  runner.fatigue = clamp(runner.fatigue - randomInt(2, 5), 0, 100);
  runner.form = clamp(runner.form + (runner.fatigue < 30 ? 0.5 : -0.3), 0, 100);
  runner.motivation = clamp(runner.motivation + (Math.random() * 0.5 - 0.2), 0, 100);

  // Injury recovery
  if (runner.injuryDays > 0) {
    runner.injuryDays--;
    runner.fatigue = clamp(runner.fatigue - 3, 0, 100);
    return { changed: true, news: null };
  }

  // Injury risk
  if (runner.fatigue > 70 && Math.random() < 0.005) {
    runner.injuryDays = randomInt(3, 15);
    return { changed: true, news: `${runner.firstName} ${runner.lastName} se lesionó` };
  }

  // Retirement (age 40+)
  if (age >= 42 && Math.random() < 0.01) {
    runner.retired = true;
    return { changed: true, news: `${runner.firstName} ${runner.lastName} anuncia su retiro` };
  }
  if (age >= 38 && runner.motivation < 20 && Math.random() < 0.02) {
    runner.retired = true;
    return { changed: true, news: `${runner.firstName} ${runner.lastName} se retira` };
  }

  return { changed: true, news: null };
}

function handleAging(runner: WorldRunner): { aged: boolean; news: string | null } {
  // Called when runner has a birthday
  const age = runner.age;

  // Youth growth boost
  if (age < 23) {
    runner.speed = clamp(runner.speed + Math.random() * 0.5, 0, runner.geneticSpeed);
    runner.endurance = clamp(runner.endurance + Math.random() * 0.5, 0, runner.geneticEndurance);
    runner.vo2max = clamp(runner.vo2max + Math.random() * 0.5, 0, runner.geneticVo2max);
    runner.threshold = clamp(runner.threshold + Math.random() * 0.4, 0, runner.geneticThreshold);
  }

  // Peak stability
  if (age >= 23 && age <= 30) {
    // Slight natural growth
    runner.speed = clamp(runner.speed + Math.random() * 0.2, 0, runner.geneticSpeed);
    runner.endurance = clamp(runner.endurance + Math.random() * 0.2, 0, runner.geneticEndurance);
  }

  // Decline
  if (age >= 35) {
    const declineMul = age >= 40 ? 0.03 : 0.015;
    runner.speed = clamp(runner.speed - Math.random() * declineMul * 100, 0, runner.geneticSpeed);
    runner.endurance = clamp(runner.endurance - Math.random() * declineMul * 100 * 0.6, 0, runner.geneticEndurance);
    runner.vo2max = clamp(runner.vo2max - Math.random() * declineMul * 100, 0, runner.geneticVo2max);
    runner.motivation = clamp(runner.motivation - Math.random() * 2, 0, 100);
  }

  if (age >= 32) {
    runner.speed = clamp(runner.speed - Math.random() * 1, 0, runner.geneticSpeed);
  }

  return { aged: true, news: null };
}

export function createInitialWorld(totalDays: number): WorldState {
  const runners: WorldRunner[] = [];

  // Build a distribution: ~50 from Argentina, ~250 from other countries
  const argentinaCount = 50;
  const restCount = 250;

  for (let i = 0; i < argentinaCount; i++) {
    const r = generateWorldRunner(totalDays);
    r.countryId = 13;
    r.firstName = pick(getMaleNames(13));
    r.lastName = pick(getSurnames(13));
    runners.push(r);
  }

  const otherCountries = COUNTRIES.filter(c => c.id !== 13);
  for (let i = 0; i < restCount; i++) {
    const country = pick(otherCountries);
    const r = generateWorldRunner(totalDays);
    r.countryId = country.id;
    runners.push(r);
  }

  // Sort by rough ranking points
  runners.sort((a, b) => b.rankingPoints - a.rankingPoints);
  runners.forEach((r, i) => { r.rankingPoints = Math.max(0, 5000 - i * 15 + randomInt(-100, 100)); });

  return { runners, worldRecords: [], totalDays };
}

export function simulateWorldDay(
  state: WorldState,
  day: number,
  month: number,
  year: number,
): { news: NewsItem[]; records: WorldRecordEntry[] } {
  const news: NewsItem[] = [];
  const records: WorldRecordEntry[] = [];
  const newsId = { current: state.totalDays * 100 };

  const getNid = () => {
    newsId.current++;
    return newsId.current;
  };

  // Simulate each runner
  for (const runner of state.runners) {
    const result = simulateRunnerDay(runner, state.totalDays);
    if (result.news) {
      news.push({
        id: getNid(), day, month, year,
        text: result.news,
        type: 'GENERAL',
      });
    }

    // Birthday handling (every 365 days)
    if (state.totalDays > 0 && state.totalDays % 365 === 0 && !runner.retired) {
      runner.age++;
      handleAging(runner);
    }
  }

  // Weekly rankings update (simplified: just re-calculate based on performance)
  if (state.totalDays % 7 === 0) {
    recalcWorldRankings(state);
  }

  // Talent generation every 60 days
  if (state.totalDays % 60 === 0 && state.totalDays > 10) {
    const count = randomInt(2, 5);

    for (let i = 0; i < count; i++) {
      const talent = generateWorldRunner(state.totalDays);
      talent.age = randomInt(16, 19);
      talent.potential = randomInt(80, 100);
      talent.talent = randomInt(60, 95);
      state.runners.push(talent);

      const country = COUNTRIES.find(c => c.id === talent.countryId);
      news.push({
        id: getNid(), day, month, year,
        text: `Nuevo talento: ${talent.firstName} ${talent.lastName} (${country?.name ?? '?'}), ${talent.age} años`,
        type: 'TALENT',
      });
    }
  }

  // Major races on specific months
  for (const major of MAJOR_RACES) {
    if (month === major.month && state.totalDays % 365 < 5) {
      const activeRunners = state.runners.filter(r => !r.retired && r.injuryDays === 0 && r.age >= 18);
      const participants = activeRunners.slice(0, 30); // Top 30 by form
      participants.sort((a, b) => b.form - a.form);

      const results = participants.map(r => ({
        runner: r,
        time: estimateRaceTime(r, major.distance),
      }));
      results.sort((a, b) => a.time - b.time);

      // Update winners
      results.slice(0, 5).forEach((r, i) => {
        r.runner.wins += i === 0 ? 1 : 0;
        r.runner.podiums += i < 3 ? 1 : 0;
        r.runner.totalRaces += 1;
        const pts = Math.max(0, 100 - i * 20);
        r.runner.rankingPoints += pts;
      });

      const winner = results[0];
      const timeStr = formatTime(winner.time);

      // Check world record
      const existing = state.worldRecords.find(wr => wr.distance === major.distance);
      if (!existing || winner.time < existing.seconds) {
        const record: WorldRecordEntry = {
          distance: major.distance,
          holderName: `${winner.runner.firstName} ${winner.runner.lastName}`,
          holderCountryId: winner.runner.countryId,
          holderId: winner.runner.id,
          time: timeStr,
          seconds: winner.time,
          year,
        };
        if (!existing) state.worldRecords.push(record);
        else {
          const idx = state.worldRecords.findIndex(wr => wr.distance === major.distance);
          state.worldRecords[idx] = record;
        }
        records.push(record);

        winner.runner.isLegend = true;
        news.push({
          id: getNid(), day, month, year,
          text: `¡Récord mundial! ${winner.runner.firstName} ${winner.runner.lastName} gana ${major.name} en ${timeStr}`,
          type: 'RECORD',
        });
      } else {
        news.push({
          id: getNid(), day, month, year,
          text: `${winner.runner.firstName} ${winner.runner.lastName} gana ${major.name} (${timeStr})`,
          type: 'RACE',
        });
      }
    }
  }

  // Clean up retired runners > 300
  if (state.runners.length > 400) {
    state.runners = state.runners.filter(r => !r.retired);
  }

  state.totalDays++;
  return { news, records };
}

function recalcWorldRankings(state: WorldState): void {
  const active = state.runners.filter(r => !r.retired);
  active.sort((a, b) => b.rankingPoints - a.rankingPoints);
  active.forEach((r, i) => {
    // Points decay slightly
    r.rankingPoints = Math.max(0, r.rankingPoints - randomInt(0, 2));
  });
}

export function getWorldTop100(state: WorldState): WorldRunner[] {
  return state.runners
    .filter(r => !r.retired)
    .sort((a, b) => b.rankingPoints - a.rankingPoints)
    .slice(0, 100);
}

export function getWorldLegends(state: WorldState): WorldRunner[] {
  return state.runners.filter(r => r.isLegend);
}
