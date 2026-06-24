import type { Race } from '../domain/race';
import { COUNTRIES, getCountry } from '../domain/country';
import { MAJOR_RACES } from '../domain/race';
import { pick, randomInt, nextId } from '../utils/random';

const DISTANCES = [1000, 3000, 5000, 10000, 15000, 21097, 42195];
const LEVELS: Race['level'][] = ['LOCAL', 'PROVINCIAL', 'NATIONAL', 'CONTINENTAL', 'WORLD'];

const RACE_NAMES = [
  'Carrera de {city}', 'Gran Premio de {city}', 'Trofeo {city}', '10K de {city}',
  'Media Maratón de {city}', 'Cross de {city}', 'Maratón de {city}', '5K {city}',
  'Circuito de {city}', 'Desafío de {city}',
];

const CITIES: Record<number, string[]> = {
  1: ['Nairobi', 'Eldoret', 'Iten', 'Nyeri', 'Kisumu'],
  2: ['Adís Abeba', 'Gondar', 'Bishoftu', 'Mekele', 'Jimma'],
  3: ['Kampala', 'Jinja', 'Mbale', 'Gulu', 'Lira'],
  4: ['Denver', 'Portland', 'Nueva York', 'Boston', 'Chicago', 'Los Ángeles', 'Houston', 'Atlanta'],
  5: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa', 'Calgary'],
  6: ['Madrid', 'Valencia', 'Barcelona', 'Sevilla', 'Bilbao', 'Zaragoza'],
  7: ['París', 'Lyon', 'Marsella', 'Toulouse', 'Burdeos'],
  8: ['Roma', 'Milán', 'Turín', 'Florencia', 'Bolonia'],
  9: ['Berlín', 'Múnich', 'Hamburgo', 'Fráncfort', 'Colonia'],
  10: ['Londres', 'Mánchester', 'Birmingham', 'Glasgow', 'Leeds'],
  11: ['Tokio', 'Osaka', 'Kioto', 'Nagoya', 'Sapporo'],
  12: ['Sídney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaida'],
  13: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'],
  14: ['São Paulo', 'Río de Janeiro', 'Brasilia', 'Curitiba', 'Porto Alegre'],
  15: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla', 'Querétaro'],
  16: ['Casablanca', 'Rabat', 'Marrakech', 'Fez', 'Tánger'],
  17: ['Johannesburgo', 'Ciudad del Cabo', 'Durban', 'Pretoria', 'Puerto Elizabeth'],
  18: ['Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga'],
  19: ['Ámsterdam', 'Róterdam', 'La Haya', 'Utrecht', 'Eindhoven'],
  20: ['Estocolmo', 'Gotemburgo', 'Malmö', 'Uppsala', 'Linköping'],
};

function getPrizeByLevel(level: Race['level']): number {
  switch (level) {
    case 'LOCAL': return randomInt(50, 200);
    case 'PROVINCIAL': return randomInt(200, 800);
    case 'NATIONAL': return randomInt(800, 3000);
    case 'CONTINENTAL': return randomInt(3000, 10000);
    case 'WORLD': return randomInt(10000, 30000);
  }
}

function getPrestigeByLevel(level: Race['level']): number {
  switch (level) {
    case 'LOCAL': return randomInt(5, 15);
    case 'PROVINCIAL': return randomInt(15, 30);
    case 'NATIONAL': return randomInt(30, 55);
    case 'CONTINENTAL': return randomInt(55, 80);
    case 'WORLD': return randomInt(80, 98);
  }
}

function chooseLevel(daysPlayed: number): Race['level'] {
  if (daysPlayed < 30) return 'LOCAL';
  if (daysPlayed < 90) {
    return pick([...Array(6).fill('LOCAL'), ...Array(3).fill('PROVINCIAL'), 'NATIONAL'] as Race['level'][]);
  }
  if (daysPlayed < 365) {
    return pick([...Array(3).fill('LOCAL'), ...Array(4).fill('PROVINCIAL'), ...Array(2).fill('NATIONAL'), 'CONTINENTAL'] as Race['level'][]);
  }
  return pick(LEVELS);
}

export function generateRace(day: number, month: number, year: number, daysPlayed: number): Race {
  const level = chooseLevel(daysPlayed);
  const countryId = pick(COUNTRIES).id;
  const cities = CITIES[countryId] ?? ['Centro Deportivo'];
  const city = pick(cities);
  const distance = pick(DISTANCES);
  const country = getCountry(countryId);

  const nameTemplate = pick(RACE_NAMES);
  const name = nameTemplate.replace('{city}', city);

  return {
    id: nextId(),
    name,
    countryId,
    city,
    distance,
    elevationGain: randomInt(0, 400),
    prestige: getPrestigeByLevel(level),
    prizePool: getPrizeByLevel(level),
    raceDate: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    level,
    isMajor: false,
  };
}

export function generateWeeklyRaces(currentDay: number, currentMonth: number, currentYear: number, daysPlayed: number): Race[] {
  const races: Race[] = [];
  const numRaces = randomInt(2, 5);

  for (let i = 0; i < numRaces; i++) {
    const offset = randomInt(1, 14);
    let d = currentDay + offset;
    let m = currentMonth;
    let y = currentYear;
    const dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (d > dim[m - 1]) { d -= dim[m - 1]; m++; }
    if (m > 12) { m = 1; y++; }
    races.push(generateRace(d, m, y, daysPlayed));
  }

  return races;
}

export function getMajorRaceForDate(month: number, day: number): Race | null {
  const major = MAJOR_RACES.find(r => r.raceDate === `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
  if (!major) return null;
  return {
    ...major,
    id: nextId(),
    level: 'WORLD',
    isMajor: true,
  };
}
