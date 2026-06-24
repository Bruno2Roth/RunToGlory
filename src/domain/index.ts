export type { Country } from './country';
export { COUNTRIES, getCountry } from './country';

export type { Genetics, Archetype } from './genetics';
export { generateGenetics, getDominantDistance, ARCHETYPES } from './genetics';

export type { Athlete } from './athlete';
export { createAthlete, getAgeCategory } from './athlete';

export type { TrainingType } from './training';
export { TRAINING_DEFS } from './training';

export type { Race, RaceResult } from './race';
export { MAJOR_RACES, getDistanceLabel } from './race';

export type { Club, ClubOffer } from './club';
export { INITIAL_CLUBS, CLUBS, getClub } from './club';

export type { HiredStaff, StaffType } from './staff';
export { STAFF_DEFS } from './staff';

export type { Injury } from './injury';
export { INJURY_NAMES, getSeverityInfo } from './injury';

export type { SponsorTier, SponsorTierDef, ActiveSponsor } from './sponsor';
export { SPONSOR_TIERS, getAvailableSponsors } from './sponsor';


export type { SaveGame } from './save';
