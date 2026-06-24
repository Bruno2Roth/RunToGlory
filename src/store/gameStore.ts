import { create } from 'zustand';
import type { Athlete } from '../domain/athlete';
import type { Genetics } from '../domain/genetics';
import { createAthlete } from '../domain/athlete';
import type { TrainingType } from '../domain/training';
import { TRAINING_DEFS } from '../domain/training';
import type { SaveGame } from '../domain/save';
import type { ClubOffer } from '../domain/club';
import { INITIAL_CLUBS, getClub } from '../domain/club';
import type { StaffType, HiredStaff } from '../domain/staff';
import { STAFF_DEFS } from '../domain/staff';
import type { ActiveSponsor, SponsorTier } from '../domain/sponsor';
import { SPONSOR_TIERS } from '../domain/sponsor';
import type { NewsItem } from '../domain/news';
import { generateNews } from '../domain/news';
import type { Injury } from '../domain/injury';
import { getSeverityInfo } from '../domain/injury';
import { clamp, randomInt, nextId, pick } from '../utils/random';
import type { RaceDistance } from '../utils/constants';
import { RACE_DISTANCES, DISTANCE_METERS } from '../utils/constants';
import type { WorldRunner } from '../domain/world';
import { createInitialWorld, simulateWorldDay } from '../world/worldSimulation';
import { isDistanceUnlocked, type UnlockStats } from '../domain/distanceUnlock';

export interface GameState {
  athlete: Athlete | null;
  currentDay: number;
  currentMonth: number;
  currentYear: number;
  totalDaysPlayed: number;
  nextRaceDays: number;
  raceHistory: { position: number; prize: number; raceName: string }[];

  lastTrainingDay: number;
  clubOffers: ClubOffer[];
  hiredStaff: HiredStaff[];
  activeSponsor: ActiveSponsor | null;
  news: NewsItem[];
  availableRaceDistances: RaceDistance[];
  worldRunners: WorldRunner[];

  tutorialPhase: string;
  weeklyMileage: number;

  newGame: (age?: number, countryId?: number, genetics?: Genetics) => void;
  advanceDay: () => void;
  performTraining: (type: TrainingType) => string | null;
  finishRace: (position: number, prize: number, distance: RaceDistance) => void;
  getSaveData: () => { save: SaveGame; athlete: Athlete } | null;
  loadGame: (data: { save: SaveGame; athlete: Athlete }) => void;
  resetGame: () => void;
  setTutorialPhase: (phase: string) => void;
  updateAvailableDistances: () => void;

  changeClub: (clubId: number) => void;
  rejectClubOffer: () => void;
  hireStaff: (type: StaffType) => boolean;
  fireStaff: (staffId: number) => void;
  signSponsor: (tier: SponsorTier) => void;
  cancelSponsor: () => void;
  treatInjury: (method: 'REST' | 'PHYSIO') => void;
  clearNews: () => void;
}

const ALL_DISTANCES: RaceDistance[] = ['3K', '5K', '10K', '21K'];

function today(): { day: number; month: number; year: number } {
  const d = new Date();
  return { day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() };
}

function ageFromDate(createdAt: string, cy: number, cm: number, cd: number): number {
  const b = new Date(createdAt);
  let age = cy - b.getFullYear();
  if (cm < b.getMonth() + 1 || (cm === b.getMonth() + 1 && cd < b.getDate())) age--;
  return Math.max(16, age);
}

function checkInjury(athlete: Athlete, fatigueCost: number): Injury | null {
  const risk = athlete.fatigue * ((100 - athlete.injuryRisk) / 100) * (fatigueCost / 10);
  if (Math.random() * 100 < risk && fatigueCost > 0) {
    const names = ['Sobrecarga gemelar', 'Contractura femoral', 'Tendinitis aquílea', 'Distensión isquiotibial', 'Periostitis tibial'];
    const severity = risk > 30 ? 3 : risk > 15 ? 2 : 1;
    const days = getSeverityInfo(severity).days;
    return {
      id: nextId(),
      athleteId: athlete.id,
      name: names[Math.floor(Math.random() * names.length)],
      severity,
      daysRemaining: days,
      createdAt: new Date().toISOString(),
    };
  }
  return null;
}

function generateClubOffer(athlete: Athlete): ClubOffer | null {
  const currentClub = getClub(athlete.clubId);
  if (!currentClub) return null;
  const betterClubs = INITIAL_CLUBS
    .map((c, i) => ({ ...c, id: i + 1 }))
    .filter(c => c.prestige > currentClub.prestige && c.id !== currentClub.id);
  if (betterClubs.length === 0) return null;
  const chosen = pick(betterClubs);
  const salary = Math.round(chosen.prestige * 4 + chosen.budget * 0.008);
  return { clubId: chosen.id, salary, daysUntilExpiry: 10 };
}

export const useGameStore = create<GameState>((set, get) => ({
  athlete: null,
  currentDay: today().day,
  currentMonth: today().month,
  currentYear: today().year,
  totalDaysPlayed: 0,
  nextRaceDays: 15,
  raceHistory: [],

  lastTrainingDay: -1,
  clubOffers: [],
  hiredStaff: [],
  activeSponsor: null,
  news: [],
  availableRaceDistances: ['1K', '3K'],
  worldRunners: [],
  tutorialPhase: 'WELCOME',
  weeklyMileage: 0,

  newGame: (age, countryId, genetics) => {
    const athlete = createAthlete(age, countryId, genetics);
    const d = today();
    const world = createInitialWorld(0);
    set({
      athlete,
      currentDay: d.day,
      currentMonth: d.month,
      currentYear: d.year,
      totalDaysPlayed: 0,
      nextRaceDays: 0,
      raceHistory: [],
      lastTrainingDay: -1,
      clubOffers: [],
      hiredStaff: [],
      activeSponsor: null,
      news: [],
      availableRaceDistances: ['1K', '3K'],
      worldRunners: world.runners,
      tutorialPhase: 'WELCOME',
      weeklyMileage: 0,
    });
  },

  advanceDay: () => {
    const s = get();
    if (!s.athlete) return;

    let nd = s.currentDay + 1;
    let nm = s.currentMonth;
    let ny = s.currentYear;
    const dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (nd > dim[nm - 1]) { nd = 1; nm++; }
    if (nm > 12) { nm = 1; ny++; }

    const a = { ...s.athlete };
    const totalDays = s.totalDaysPlayed + 1;

    // Fatigue recovery (base + nutritionist bonus)
    let recoveryRate = 10;
    if (s.hiredStaff.some(st => st.type === 'NUTRITIONIST')) recoveryRate = Math.round(recoveryRate * 1.15);
    a.fatigue = clamp(a.fatigue - recoveryRate, 0, 100);
    a.form = clamp(a.form - 1, 0, 100);

    // Injury recovery
    if (a.currentInjury) {
      const inj = { ...a.currentInjury };
      inj.daysRemaining -= 1;
      if (inj.daysRemaining <= 0) {
        a.currentInjury = null;
      } else {
        a.currentInjury = inj;
      }
    }

    // Age effects
    const newAge = ageFromDate(a.createdAt, ny, nm, nd);
    if (newAge !== a.age) {
      a.age = newAge;
      if (a.age >= 31) {
        const rate = a.age >= 37 ? 0.03 : 0.01;
        a.speed = clamp(Math.round(a.speed * (1 - rate)), 0, a.geneticSpeed);
        a.endurance = clamp(Math.round(a.endurance * (1 - rate * 0.7)), 0, a.geneticEndurance);
        a.vo2max = clamp(Math.round(a.vo2max * (1 - rate)), 0, a.geneticVo2max);
      }
      if (a.age >= 23 && a.age <= 30) {
        a.speed = clamp(Math.round(a.speed * 1.005), 0, a.geneticSpeed);
        a.endurance = clamp(Math.round(a.endurance * 1.005), 0, a.geneticEndurance);
      }
    }

    // Monthly salary
    if (a.clubSalary > 0 && totalDays % 30 === 0) {
      a.money += a.clubSalary;
      a.totalSalaryEarned += a.clubSalary;
    }

    // Sponsor monthly payment
    if (s.activeSponsor && totalDays % 30 === 0) {
      a.money += s.activeSponsor.monthlyPayment;
    }

    // Staff monthly salary
    if (s.hiredStaff.length > 0 && totalDays % 30 === 0) {
      const staffCost = s.hiredStaff.reduce((sum, st) => sum + STAFF_DEFS[st.type].monthlySalary, 0);
      a.money -= staffCost;
    }

    // Generate club offers every ~15 days
    const newOffers = [...s.clubOffers];
    const existingOffer = newOffers.length > 0;
    if (!existingOffer && totalDays % 15 === 0 && totalDays > 5) {
      const offer = generateClubOffer(a);
      if (offer) newOffers.push(offer);
    }
    // Decrease expiry
    for (let i = newOffers.length - 1; i >= 0; i--) {
      newOffers[i] = { ...newOffers[i], daysUntilExpiry: newOffers[i].daysUntilExpiry - 1 };
      if (newOffers[i].daysUntilExpiry <= 0) newOffers.splice(i, 1);
    }

    // Generate news every ~5 days
    const newNews = [...s.news];
    if (totalDays % 5 === 0) {
      const newsItem = generateNews(nextId(), nd, nm, ny);
      newNews.unshift(newsItem);
      if (newNews.length > 20) newNews.length = 20;
    }

    // World AI simulation
    let worldRunners = [...s.worldRunners];
    if (worldRunners.length > 0) {
      const worldState = { runners: worldRunners, worldRecords: [], totalDays };
      const result = simulateWorldDay(worldState, nd, nm, ny);
      worldRunners = worldState.runners;
      for (const n of result.news) {
        newNews.unshift(n);
      }
      if (newNews.length > 25) newNews.length = 25;
    }

    const raceRemaining = s.nextRaceDays - 1;

    set({
      athlete: a,
      currentDay: nd,
      currentMonth: nm,
      currentYear: ny,
      totalDaysPlayed: totalDays,
      nextRaceDays: raceRemaining < 0 ? 0 : raceRemaining,
      clubOffers: newOffers,
      news: newNews,
      worldRunners,
    });
  },

  performTraining: (type) => {
    const s = get();
    if (!s.athlete) return 'No hay atleta';

    // 1 training per day
    if (s.lastTrainingDay === s.totalDaysPlayed) return 'Ya entrenaste hoy. Descansá para mañana.';

    // Can't train while injured
    if (s.athlete.currentInjury) return 'Lesionado. No podés entrenar.';

    const def = TRAINING_DEFS[type];
    const a = { ...s.athlete };

    // Club facility bonus
    const club = getClub(a.clubId);
    const facilityMul = club ? (0.5 + club.facilities / 100) : 1;

    // Coach bonus for speed
    const hasCoach = s.hiredStaff.some(st => st.type === 'COACH');
    const coachMul = hasCoach ? 1.1 : 1;

    a.fatigue = clamp(a.fatigue + def.fatigueCost, 0, 100);
    a.form = clamp(a.form + def.formBonus, 0, 100);

    const ageEff = a.age <= 22 ? 1.4 : a.age <= 30 ? 1.0 : a.age <= 36 ? 0.6 : 0.3;

    // Apply training gains with club/staff modifiers
    const enduranceGain = def.enduranceBoost * ageEff * facilityMul;
    const thresholdGain = def.thresholdBoost * ageEff * facilityMul;
    let vo2Gain = def.vo2Boost * ageEff * facilityMul;
    if (hasCoach && def.vo2Boost > 0) vo2Gain *= coachMul;

    a.endurance = clamp(Math.round((a.endurance + enduranceGain) * 10) / 10, 0, a.geneticEndurance);
    a.threshold = clamp(Math.round((a.threshold + thresholdGain) * 10) / 10, 0, a.geneticThreshold);
    a.vo2max = clamp(Math.round((a.vo2max + vo2Gain) * 10) / 10, 0, a.geneticVo2max);
    a.experience += 1;

    // Injury risk
    const injury = checkInjury(a, def.fatigueCost);
    if (injury) {
      a.currentInjury = injury;
      set({ athlete: a, lastTrainingDay: s.totalDaysPlayed });
      return `Lesión: ${injury.name} (${getSeverityInfo(injury.severity).days} días)`;
    }

    set({ athlete: a, lastTrainingDay: s.totalDaysPlayed });
    return null;
  },

  finishRace: (position, prize, distance) => {
    const s = get();
    if (!s.athlete) return;

    const a = { ...s.athlete };
    a.totalRaces += 1;
    if (position === 1) a.wins += 1;
    if (position <= 3) a.podiums += 1;
    a.money += prize;
    a.totalEarnings += prize;
    a.prestige = clamp(a.prestige + Math.max(0, 11 - position), 0, 100);
    a.experience += 20;
    a.vo2max = clamp(Math.round((a.vo2max + 0.1) * 10) / 10, 0, a.geneticVo2max);
    a.confidence = clamp(a.confidence + 2, 0, 100);
    a.fatigue = clamp(a.fatigue + 15, 0, 100);

    // Distance experience
    a.distanceExp = { ...a.distanceExp };
    a.distanceExp[distance] = (a.distanceExp[distance] ?? 0) + 1;

    // Ranking points (scaled by distance)
    const distMultiplier: Record<string, number> = { '1K': 0.3, '3K': 0.5, '5K': 1, '10K': 1.5, '15K': 1.8, '21K': 2, 'MARATHON': 3 };
    const points = Math.max(0, (100 - position * 3) * (distMultiplier[distance] ?? 1));
    a.rankingPoints += Math.round(points);
    a.nationalRank = Math.max(1, Math.round(1000000 / (a.rankingPoints + 1000)));

    // Generate news for top 3
    const newNews = [...s.news];
    if (position <= 3) {
      const newsItem: NewsItem = {
        id: nextId(),
        day: s.currentDay,
        month: s.currentMonth,
        year: s.currentYear,
        text: `¡${a.firstName} ${a.lastName} terminó ${position}° en ${distance}!`,
        type: 'RACE',
      };
      newNews.unshift(newsItem);
      if (newNews.length > 20) newNews.length = 20;
    }

    // Build unlock stats
    const completedRaces = a.distanceExp as Record<RaceDistance, number>;
    const unlockStats: UnlockStats = { completedRaces, weeklyMileage: s.weeklyMileage, weeksAtMileage: 0, totalDaysPlayed: s.totalDaysPlayed };

    // Calculate available distances
    const available: RaceDistance[] = ['1K', '3K'];
    for (const d of RACE_DISTANCES) {
      if (isDistanceUnlocked(d, a, unlockStats) && !available.includes(d)) {
        available.push(d);
      }
    }
    available.sort((a, b) => DISTANCE_METERS[a] - DISTANCE_METERS[b]);

    set({
      athlete: a,
      nextRaceDays: 15,
      raceHistory: [...s.raceHistory, { position, prize, raceName: distance }],
      news: newNews,
      availableRaceDistances: available,
    });
  },

  setTutorialPhase: (phase) => {
    set({ tutorialPhase: phase });
  },

  updateAvailableDistances: () => {
    const s = get();
    if (!s.athlete) return;
    const completedRaces = s.athlete.distanceExp as Record<RaceDistance, number>;
    const unlockStats: UnlockStats = { completedRaces, weeklyMileage: s.weeklyMileage, weeksAtMileage: 0, totalDaysPlayed: s.totalDaysPlayed };
    const available: RaceDistance[] = ['1K', '3K'];
    for (const d of RACE_DISTANCES) {
      if (isDistanceUnlocked(d, s.athlete, unlockStats) && !available.includes(d)) {
        available.push(d);
      }
    }
    available.sort((a, b) => DISTANCE_METERS[a] - DISTANCE_METERS[b]);
    set({ availableRaceDistances: available });
  },

  getSaveData: () => {
    const s = get();
    if (!s.athlete) return null;
    return {
      save: {
        id: 1,
        currentDay: s.currentDay,
        currentMonth: s.currentMonth,
        currentYear: s.currentYear,
        playerAthleteId: s.athlete.id,
      },
      athlete: s.athlete,
    };
  },

  loadGame: (data) => {
    const world = createInitialWorld(0);
    const a = data.athlete;
    const completedRaces = a.distanceExp as Record<RaceDistance, number>;
    const unlockStats: UnlockStats = { completedRaces, weeklyMileage: 0, weeksAtMileage: 0, totalDaysPlayed: 0 };
    const available: RaceDistance[] = ['1K', '3K'];
    for (const d of RACE_DISTANCES) {
      if (isDistanceUnlocked(d, a, unlockStats) && !available.includes(d)) available.push(d);
    }
    available.sort((a, b) => DISTANCE_METERS[a] - DISTANCE_METERS[b]);

    set({
      athlete: data.athlete,
      currentDay: data.save.currentDay,
      currentMonth: data.save.currentMonth,
      currentYear: data.save.currentYear,
      totalDaysPlayed: 0,
      nextRaceDays: 15,
      raceHistory: [],
      lastTrainingDay: -1,
      clubOffers: [],
      hiredStaff: [],
      activeSponsor: null,
      news: [],
      availableRaceDistances: available,
      worldRunners: world.runners,
      tutorialPhase: 'COMPLETE',
      weeklyMileage: 0,
    });
  },

  resetGame: () => {
    const d = today();
    set({
      athlete: null,
      currentDay: d.day,
      currentMonth: d.month,
      currentYear: d.year,
      totalDaysPlayed: 0,
      nextRaceDays: 15,
      raceHistory: [],
      lastTrainingDay: -1,
      clubOffers: [],
      hiredStaff: [],
      activeSponsor: null,
      news: [],
      availableRaceDistances: ['1K', '3K'],
      worldRunners: [],
      tutorialPhase: 'WELCOME',
      weeklyMileage: 0,
    });
  },

  changeClub: (clubId) => {
    const s = get();
    if (!s.athlete) return;
    const club = getClub(clubId);
    if (!club) return;

    const a = { ...s.athlete };
    a.clubId = clubId;
    a.clubSalary = Math.round(club.prestige * 4 + club.budget * 0.008);
    a.clubJoinedAt = new Date().toISOString();

    const newNews: NewsItem = {
      id: nextId(), day: s.currentDay, month: s.currentMonth, year: s.currentYear,
      text: `¡${a.firstName} ${a.lastName} fichó por ${club.name}!`,
      type: 'TRANSFER',
    };

    set({
      athlete: a,
      clubOffers: [],
      news: [newNews, ...s.news].slice(0, 20),
    });
  },

  rejectClubOffer: () => {
    set({ clubOffers: [] });
  },

  hireStaff: (type) => {
    const s = get();
    if (!s.athlete) return false;
    if (s.hiredStaff.some(st => st.type === type)) return false;
    const def = STAFF_DEFS[type];
    if (s.athlete.money < def.hireCost) return false;

    const a = { ...s.athlete };
    a.money -= def.hireCost;

    set({
      athlete: a,
      hiredStaff: [...s.hiredStaff, { id: nextId(), type, hiredAt: new Date().toISOString() }],
    });
    return true;
  },

  fireStaff: (staffId) => {
    const s = get();
    if (!s.athlete) return;
    set({ hiredStaff: s.hiredStaff.filter(st => st.id !== staffId) });
  },

  signSponsor: (tier) => {
    const s = get();
    if (!s.athlete) return;
    const def = SPONSOR_TIERS.find(t => t.tier === tier);
    if (!def) return;
    if (s.athlete.prestige < def.minPrestige) return;

    set({
      activeSponsor: {
        tier: def.tier,
        name: def.name,
        monthlyPayment: def.monthlyPayment,
        signedAt: new Date().toISOString(),
      },
    });
  },

  cancelSponsor: () => {
    set({ activeSponsor: null });
  },

  treatInjury: (method) => {
    const s = get();
    if (!s.athlete || !s.athlete.currentInjury) return;

    const injury: Injury = s.athlete.currentInjury;
    const a = { ...s.athlete };

    if (method === 'PHYSIO') {
      const hasPhysio = s.hiredStaff.some(st => st.type === 'PHYSIO');
      const cost = hasPhysio ? 0 : 50 * injury.severity;
      if (a.money < cost) return;
      a.money -= cost;
      const updated: Injury = { ...injury, daysRemaining: Math.max(0, injury.daysRemaining - 5) };
      a.currentInjury = updated.daysRemaining <= 0 ? null : updated;
    } else {
      const updated: Injury = { ...injury, daysRemaining: Math.round(injury.daysRemaining * 0.7) };
      a.currentInjury = updated.daysRemaining <= 0 ? null : updated;
    }

    set({ athlete: a });
  },

  clearNews: () => {
    set({ news: [] });
  },
}));
