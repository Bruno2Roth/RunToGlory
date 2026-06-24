export const GAME_VERSION = '0.1.0';

export const AGE = {
  CAREER_START: 16,
  YOUNG_MAX: 22,
  PEAK_START: 23,
  PEAK_END: 30,
  DECLINE_START: 31,
  DECLINE_END: 36,
  MASTER_START: 37,
  MAX_AGE: 50,
} as const;

export const ATTRIBUTE = {
  MIN: 0,
  MAX: 100,
  START_MIN: 15,
  START_MAX: 40,
} as const;

export const FATIGUE = { MIN: 0, MAX: 100, START: 10 } as const;
export const FORM = { MIN: 0, MAX: 100, START: 60 } as const;
export const MONEY = { START: 300 } as const;

export const RACE_DISTANCES = ['1K', '3K', '5K', '10K', '15K', '21K', 'MARATHON'] as const;
export type RaceDistance = (typeof RACE_DISTANCES)[number];

export const DISTANCE_METERS: Record<RaceDistance, number> = {
  '1K': 1000,
  '3K': 3000,
  '5K': 5000,
  '10K': 10000,
  '15K': 15000,
  '21K': 21097,
  'MARATHON': 42195,
};

export const TRAINING_ZONES = ['Z1', 'Z2', 'Z3', 'Z4', 'Z5'] as const;
export type TrainingZone = (typeof TRAINING_ZONES)[number];

export const RACE_LEVELS = ['LOCAL', 'PROVINCIAL', 'NATIONAL', 'CONTINENTAL', 'WORLD'] as const;
export type RaceLevel = (typeof RACE_LEVELS)[number];

export const COMPETITION_PHASES = ['CONSERVE', 'MAINTAIN', 'ATTACK', 'SPRINT'] as const;
export type CompetitionPhase = (typeof COMPETITION_PHASES)[number];

export const TRAINING_TYPES = ['EASY_RUN', 'LONG_RUN', 'PROGRESSIVE', 'TEMPO', 'VO2_MAX', 'HILLS', 'SPEED', 'RECOVERY'] as const;
export type TrainingType = (typeof TRAINING_TYPES)[number];
