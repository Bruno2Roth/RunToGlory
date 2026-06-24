import * as SQLite from 'expo-sqlite';
import type { Athlete } from '../domain/athlete';
import type { SaveGame } from '../domain/save';

let db: SQLite.SQLiteDatabase | null = null;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS countries (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  running_level INTEGER,
  popularity INTEGER
);

CREATE TABLE IF NOT EXISTS clubs (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  country_id INTEGER,
  prestige INTEGER,
  facilities INTEGER,
  budget REAL,
  FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE TABLE IF NOT EXISTS athletes (
  id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  age INTEGER,
  country_id INTEGER,
  club_id INTEGER,
  speed REAL,
  endurance REAL,
  vo2max REAL,
  threshold REAL,
  economy REAL,
  strength REAL,
  recovery REAL,
  discipline REAL,
  motivation REAL,
  confidence REAL,
  race_iq REAL,
  fatigue REAL,
  form REAL,
  money REAL,
  popularity REAL,
  prestige REAL,
  genetic_speed REAL,
  genetic_endurance REAL,
  genetic_vo2max REAL,
  genetic_threshold REAL,
  genetic_economy REAL,
  genetic_strength REAL,
  genetic_recovery REAL,
  injury_risk REAL,
  retired INTEGER DEFAULT 0,
  created_at TEXT,
  archetype TEXT,
  total_races INTEGER DEFAULT 0,
  total_earnings REAL DEFAULT 0,
  wins INTEGER DEFAULT 0,
  podiums INTEGER DEFAULT 0,
  experience INTEGER DEFAULT 0,
  world_rank INTEGER DEFAULT 9999,
  FOREIGN KEY (country_id) REFERENCES countries(id),
  FOREIGN KEY (club_id) REFERENCES clubs(id)
);

CREATE TABLE IF NOT EXISTS staff (
  id INTEGER PRIMARY KEY,
  club_id INTEGER,
  name TEXT,
  role TEXT,
  level INTEGER,
  salary REAL,
  FOREIGN KEY (club_id) REFERENCES clubs(id)
);

CREATE TABLE IF NOT EXISTS sponsors (
  id INTEGER PRIMARY KEY,
  name TEXT,
  prestige INTEGER,
  monthly_payment REAL
);

CREATE TABLE IF NOT EXISTS athlete_sponsors (
  id INTEGER PRIMARY KEY,
  athlete_id INTEGER,
  sponsor_id INTEGER,
  start_date TEXT,
  end_date TEXT,
  FOREIGN KEY (athlete_id) REFERENCES athletes(id),
  FOREIGN KEY (sponsor_id) REFERENCES sponsors(id)
);

CREATE TABLE IF NOT EXISTS trainings (
  id INTEGER PRIMARY KEY,
  athlete_id INTEGER,
  type TEXT,
  zone TEXT,
  distance REAL,
  duration INTEGER,
  intensity INTEGER,
  fatigue_generated REAL,
  training_date TEXT,
  FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE IF NOT EXISTS injuries (
  id INTEGER PRIMARY KEY,
  athlete_id INTEGER,
  name TEXT,
  severity INTEGER,
  days_remaining INTEGER,
  created_at TEXT,
  FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE IF NOT EXISTS races (
  id INTEGER PRIMARY KEY,
  name TEXT,
  country_id INTEGER,
  city TEXT,
  distance REAL,
  elevation_gain REAL,
  prestige INTEGER,
  prize_pool REAL,
  race_date TEXT,
  level TEXT,
  is_major INTEGER DEFAULT 0,
  FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE TABLE IF NOT EXISTS race_results (
  id INTEGER PRIMARY KEY,
  race_id INTEGER,
  athlete_id INTEGER,
  position INTEGER,
  finish_time INTEGER,
  earnings REAL,
  points INTEGER,
  FOREIGN KEY (race_id) REFERENCES races(id),
  FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE IF NOT EXISTS rankings (
  id INTEGER PRIMARY KEY,
  athlete_id INTEGER,
  national_rank INTEGER,
  world_rank INTEGER,
  ranking_points INTEGER,
  FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE IF NOT EXISTS save_game (
  id INTEGER PRIMARY KEY,
  current_day INTEGER,
  current_month INTEGER,
  current_year INTEGER,
  player_athlete_id INTEGER,
  FOREIGN KEY (player_athlete_id) REFERENCES athletes(id)
);
`;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    db = await SQLite.openDatabaseAsync('runtoglory.db');
    await db.execAsync(SCHEMA);
    await seedInitialData(db);
  }
  return db;
}

async function seedInitialData(database: SQLite.SQLiteDatabase): Promise<void> {
  const count = await database.getFirstAsync<{ c: number }>('SELECT COUNT(*) as c FROM countries');
  if (count && count.c > 0) return;

  const countries = [
    [1, 'Kenia', 99, 90], [2, 'Etiopía', 98, 88], [3, 'Uganda', 85, 70],
    [4, 'Estados Unidos', 85, 75], [5, 'Canadá', 70, 60], [6, 'España', 80, 65],
    [7, 'Francia', 75, 60], [8, 'Italia', 70, 55], [9, 'Alemania', 70, 50],
    [10, 'Reino Unido', 78, 60], [11, 'Japón', 80, 65], [12, 'Australia', 68, 55],
    [13, 'Argentina', 55, 45], [14, 'Brasil', 50, 40], [15, 'México', 50, 40],
    [16, 'Marruecos', 60, 50], [17, 'Sudáfrica', 55, 45], [18, 'Nueva Zelanda', 55, 45],
    [19, 'Países Bajos', 60, 45], [20, 'Suecia', 55, 40],
  ];

  for (const c of countries) {
    await database.runAsync(
      'INSERT INTO countries (id, name, running_level, popularity) VALUES (?, ?, ?, ?)',
      c
    );
  }

  const clubs = [
    [1, 'Atletismo Elda', 6, 10, 15, 5000], [2, 'Club Running Zárate', 13, 8, 12, 3000],
    [3, 'Eldoret Runners', 1, 25, 20, 8000], [4, 'Addis Athletics', 2, 22, 18, 7000],
    [5, 'Kampala Harriers', 3, 15, 12, 4000], [6, 'Boston Track Club', 4, 30, 35, 15000],
    [7, 'London Athletics', 10, 28, 32, 14000], [8, 'Tokyo Running Club', 11, 25, 30, 12000],
    [9, 'Nairobi AC', 1, 35, 28, 10000], [10, 'Berliner Läufer', 9, 22, 28, 11000],
    [11, 'Paris Running', 7, 20, 25, 10000], [12, 'Roma Atletica', 8, 18, 22, 9000],
    [13, 'Sydney Striders', 12, 16, 20, 8000], [14, 'Canuck Runners', 5, 15, 18, 7000],
    [15, 'Joburg Athletics', 17, 12, 15, 5000], [16, 'Osaka Harriers', 11, 20, 25, 10000],
    [17, 'Valencia Running', 6, 18, 22, 9000], [18, 'Amsterdam Track', 19, 14, 18, 6000],
  ];

  for (const c of clubs) {
    await database.runAsync(
      'INSERT INTO clubs (id, name, country_id, prestige, facilities, budget) VALUES (?, ?, ?, ?, ?, ?)',
      c
    );
  }

  const sponsors = [
    [1, 'Nike', 95, 10000], [2, 'Adidas', 92, 9000], [3, 'Puma', 80, 6000],
    [4, 'New Balance', 75, 5000], [5, 'Asics', 78, 5500], [6, 'Brooks', 60, 3000],
    [7, 'Hoka', 55, 2500], [8, 'Saucony', 50, 2000], [9, 'Under Armour', 70, 4000],
    [10, 'Decathlon', 40, 1500],
  ];

  for (const s of sponsors) {
    await database.runAsync(
      'INSERT INTO sponsors (id, name, prestige, monthly_payment) VALUES (?, ?, ?, ?)',
      s
    );
  }
}

export async function saveAthlete(athlete: Athlete): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT OR REPLACE INTO athletes (
      id, first_name, last_name, age, country_id, club_id,
      speed, endurance, vo2max, threshold, economy, strength, recovery,
      discipline, motivation, confidence, race_iq,
      fatigue, form, money, popularity, prestige,
      genetic_speed, genetic_endurance, genetic_vo2max, genetic_threshold,
      genetic_economy, genetic_strength, genetic_recovery,
      injury_risk, retired, created_at, archetype,
      total_races, total_earnings, wins, podiums, experience, world_rank,
      national_rank, ranking_points, club_joined_at, club_salary, total_salary_earned, last_injury_check_day
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      athlete.id,
      athlete.firstName,
      athlete.lastName,
      athlete.age,
      athlete.countryId,
      athlete.clubId,
      athlete.speed,
      athlete.endurance,
      athlete.vo2max,
      athlete.threshold,
      athlete.economy,
      athlete.strength,
      athlete.recovery,
      athlete.discipline,
      athlete.motivation,
      athlete.confidence,
      athlete.raceIq,
      athlete.fatigue,
      athlete.form,
      athlete.money,
      athlete.popularity,
      athlete.prestige,
      athlete.geneticSpeed,
      athlete.geneticEndurance,
      athlete.geneticVo2max,
      athlete.geneticThreshold,
      athlete.geneticEconomy,
      athlete.geneticStrength,
      athlete.geneticRecovery,
      athlete.injuryRisk,
      athlete.retired ? 1 : 0,
      athlete.createdAt,
      athlete.archetype,
      athlete.totalRaces,
      athlete.totalEarnings,
      athlete.wins,
      athlete.podiums,
      athlete.experience,
      athlete.worldRank,
      athlete.nationalRank,
      athlete.rankingPoints,
      athlete.clubJoinedAt,
      athlete.clubSalary,
      athlete.totalSalaryEarned,
      athlete.lastInjuryCheckDay,
    ]
  );
}

export async function loadAthlete(id: number): Promise<Athlete | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>('SELECT * FROM athletes WHERE id = ?', [id]);
  if (!row) return null;
  return mapRowToAthlete(row);
}

export async function saveGame(save: SaveGame): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT OR REPLACE INTO save_game (id, current_day, current_month, current_year, player_athlete_id)
     VALUES (?, ?, ?, ?, ?)`,
    [save.id, save.currentDay, save.currentMonth, save.currentYear, save.playerAthleteId]
  );
}

export async function loadGame(): Promise<{ save: SaveGame; athlete: Athlete } | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>('SELECT * FROM save_game WHERE id = 1');
  if (!row) return null;

  const save: SaveGame = {
    id: row.id,
    currentDay: row.current_day,
    currentMonth: row.current_month,
    currentYear: row.current_year,
    playerAthleteId: row.player_athlete_id,
  };

  const athlete = await loadAthlete(save.playerAthleteId);
  if (!athlete) return null;

  return { save, athlete };
}

function mapRowToAthlete(row: any): Athlete {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    age: row.age,
    countryId: row.country_id,
    clubId: row.club_id,
    speed: row.speed,
    endurance: row.endurance,
    vo2max: row.vo2max,
    threshold: row.threshold,
    economy: row.economy,
    strength: row.strength,
    recovery: row.recovery,
    discipline: row.discipline,
    motivation: row.motivation,
    confidence: row.confidence,
    raceIq: row.race_iq,
    fatigue: row.fatigue,
    form: row.form,
    money: row.money,
    popularity: row.popularity,
    prestige: row.prestige,
    geneticSpeed: row.genetic_speed,
    geneticEndurance: row.genetic_endurance,
    geneticVo2max: row.genetic_vo2max,
    geneticThreshold: row.genetic_threshold,
    geneticEconomy: row.genetic_economy,
    geneticStrength: row.genetic_strength,
    geneticRecovery: row.genetic_recovery,
    injuryRisk: row.injury_risk,
    retired: row.retired === 1,
    createdAt: row.created_at,
    archetype: row.archetype,
    totalRaces: row.total_races ?? 0,
    totalEarnings: row.total_earnings ?? 0,
    wins: row.wins ?? 0,
    podiums: row.podiums ?? 0,
    experience: row.experience ?? 0,
    worldRank: row.world_rank ?? 9999,
    nationalRank: row.national_rank ?? 847,
    rankingPoints: row.ranking_points ?? 0,
    clubJoinedAt: row.club_joined_at ?? row.created_at,
    clubSalary: row.club_salary ?? 100,
    totalSalaryEarned: row.total_salary_earned ?? 0,
    lastInjuryCheckDay: row.last_injury_check_day ?? 0,
    currentInjury: null,
    distanceExp: { '1K': 0, '3K': 0, '5K': 0, '10K': 0, '15K': 0, '21K': 0, 'MARATHON': 0 } as Athlete['distanceExp'],
  };
}
