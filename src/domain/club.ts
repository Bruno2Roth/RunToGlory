export interface Club {
  id: number;
  name: string;
  countryId: number;
  prestige: number;
  facilities: number;
  coachLevel: number;
  budget: number;
}

export interface ClubOffer {
  clubId: number;
  salary: number;
  daysUntilExpiry: number;
}

export const INITIAL_CLUBS: Omit<Club, 'id'>[] = [
  { name: 'Atletismo Elda', countryId: 6, prestige: 10, facilities: 15, coachLevel: 12, budget: 5000 },
  { name: 'Club Running Zárate', countryId: 13, prestige: 8, facilities: 12, coachLevel: 10, budget: 3000 },
  { name: 'Eldoret Runners', countryId: 1, prestige: 25, facilities: 20, coachLevel: 28, budget: 8000 },
  { name: 'Addis Athletics', countryId: 2, prestige: 22, facilities: 18, coachLevel: 25, budget: 7000 },
  { name: 'Kampala Harriers', countryId: 3, prestige: 15, facilities: 12, coachLevel: 18, budget: 4000 },
  { name: 'Boston Track Club', countryId: 4, prestige: 30, facilities: 35, coachLevel: 40, budget: 15000 },
  { name: 'London Athletics', countryId: 10, prestige: 28, facilities: 32, coachLevel: 35, budget: 14000 },
  { name: 'Tokyo Running Club', countryId: 11, prestige: 25, facilities: 30, coachLevel: 32, budget: 12000 },
  { name: 'Nairobi AC', countryId: 1, prestige: 35, facilities: 28, coachLevel: 38, budget: 10000 },
  { name: 'Berliner Läufer', countryId: 9, prestige: 22, facilities: 28, coachLevel: 30, budget: 11000 },
  { name: 'Paris Running', countryId: 7, prestige: 20, facilities: 25, coachLevel: 28, budget: 10000 },
  { name: 'Roma Atletica', countryId: 8, prestige: 18, facilities: 22, coachLevel: 25, budget: 9000 },
  { name: 'Sydney Striders', countryId: 12, prestige: 16, facilities: 20, coachLevel: 22, budget: 8000 },
  { name: 'Canuck Runners', countryId: 5, prestige: 15, facilities: 18, coachLevel: 20, budget: 7000 },
  { name: 'Joburg Athletics', countryId: 17, prestige: 12, facilities: 15, coachLevel: 15, budget: 5000 },
  { name: 'Osaka Harriers', countryId: 11, prestige: 20, facilities: 25, coachLevel: 28, budget: 10000 },
  { name: 'Valencia Running', countryId: 6, prestige: 18, facilities: 22, coachLevel: 25, budget: 9000 },
  { name: 'Amsterdam Track', countryId: 19, prestige: 14, facilities: 18, coachLevel: 18, budget: 6000 },
];

export const CLUBS: Club[] = INITIAL_CLUBS.map((c, i) => ({ ...c, id: i + 1 }));

export function getClub(id: number | null): Club | undefined {
  if (id === null) return undefined;
  return CLUBS.find(c => c.id === id);
}
