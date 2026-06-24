import type { RaceDistance, RaceLevel } from '../utils/constants';

export interface Race {
  id: number;
  name: string;
  countryId: number;
  city: string;
  distance: number;
  elevationGain: number;
  prestige: number;
  prizePool: number;
  raceDate: string;
  level: RaceLevel;
  isMajor: boolean;
}

export interface RaceResult {
  id: number;
  raceId: number;
  athleteId: number;
  position: number;
  finishTime: number;
  earnings: number;
  points: number;
}

export const MAJOR_RACES: Omit<Race, 'id' | 'level' | 'isMajor'>[] = [
  { name: 'Maratón de Boston', countryId: 4, city: 'Boston', distance: 42195, elevationGain: 200, prestige: 100, prizePool: 150000, raceDate: '2026-04-15' },
  { name: 'Maratón de Londres', countryId: 10, city: 'Londres', distance: 42195, elevationGain: 80, prestige: 100, prizePool: 150000, raceDate: '2026-04-21' },
  { name: 'Maratón de Berlín', countryId: 9, city: 'Berlín', distance: 42195, elevationGain: 30, prestige: 100, prizePool: 150000, raceDate: '2026-09-29' },
  { name: 'Maratón de Chicago', countryId: 4, city: 'Chicago', distance: 42195, elevationGain: 50, prestige: 98, prizePool: 120000, raceDate: '2026-10-13' },
  { name: 'Maratón de Nueva York', countryId: 4, city: 'Nueva York', distance: 42195, elevationGain: 150, prestige: 99, prizePool: 130000, raceDate: '2026-11-03' },
  { name: 'Maratón de Tokio', countryId: 11, city: 'Tokio', distance: 42195, elevationGain: 40, prestige: 97, prizePool: 110000, raceDate: '2026-03-03' },
  { name: 'Maratón de Sídney', countryId: 12, city: 'Sídney', distance: 42195, elevationGain: 100, prestige: 85, prizePool: 80000, raceDate: '2026-08-18' },
];

export function getDistanceLabel(meters: number): string {
  if (meters <= 1000) return '1.000m';
  if (meters <= 3000) return '3.000m';
  if (meters <= 5000) return '5K';
  if (meters <= 10000) return '10K';
  if (meters <= 15000) return '15K';
  if (meters <= 21097) return 'Media Maratón';
  return 'Maratón';
}
