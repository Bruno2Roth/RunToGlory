CREATE TABLE countries (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    running_level INTEGER,
    popularity INTEGER
);

CREATE TABLE clubs (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    country_id INTEGER,
    prestige INTEGER,
    facilities INTEGER,
    budget REAL,
    FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE TABLE athletes (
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
    FOREIGN KEY (country_id) REFERENCES countries(id),
    FOREIGN KEY (club_id) REFERENCES clubs(id)
);

CREATE TABLE staff (
    id INTEGER PRIMARY KEY,
    club_id INTEGER,
    name TEXT,
    role TEXT,
    level INTEGER,
    salary REAL,
    FOREIGN KEY (club_id) REFERENCES clubs(id)
);

CREATE TABLE sponsors (
    id INTEGER PRIMARY KEY,
    name TEXT,
    prestige INTEGER,
    monthly_payment REAL
);

CREATE TABLE athlete_sponsors (
    id INTEGER PRIMARY KEY,
    athlete_id INTEGER,
    sponsor_id INTEGER,
    start_date TEXT,
    end_date TEXT,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id),
    FOREIGN KEY (sponsor_id) REFERENCES sponsors(id)
);

CREATE TABLE trainings (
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

CREATE TABLE injuries (
    id INTEGER PRIMARY KEY,
    athlete_id INTEGER,
    name TEXT,
    severity INTEGER,
    days_remaining INTEGER,
    created_at TEXT,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE races (
    id INTEGER PRIMARY KEY,
    name TEXT,
    country_id INTEGER,
    city TEXT,
    distance REAL,
    elevation_gain REAL,
    prestige INTEGER,
    prize_pool REAL,
    race_date TEXT,
    FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE TABLE race_results (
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

CREATE TABLE rankings (
    id INTEGER PRIMARY KEY,
    athlete_id INTEGER,
    national_rank INTEGER,
    world_rank INTEGER,
    ranking_points INTEGER,
    FOREIGN KEY (athlete_id) REFERENCES athletes(id)
);

CREATE TABLE save_game (
    id INTEGER PRIMARY KEY,
    current_day INTEGER,
    current_month INTEGER,
    current_year INTEGER,
    player_athlete_id INTEGER,
    FOREIGN KEY (player_athlete_id) REFERENCES athletes(id)
);
