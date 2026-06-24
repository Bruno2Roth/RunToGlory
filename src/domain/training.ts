export type TrainingType = 'EASY_RUN' | 'TEMPO' | 'VO2_MAX' | 'REST';

export interface TrainingDef {
  name: string;
  desc: string;
  zone: string;
  enduranceBoost: number;
  thresholdBoost: number;
  vo2Boost: number;
  fatigueCost: number;
  formBonus: number;
}

export const TRAINING_DEFS: Record<TrainingType, TrainingDef> = {
  EASY_RUN: {
    name: 'Rodaje',
    desc: '8 km en zona aeróbica',
    zone: 'Z2',
    enduranceBoost: 0.1,
    thresholdBoost: 0,
    vo2Boost: 0,
    fatigueCost: 3,
    formBonus: 0,
  },
  TEMPO: {
    name: 'Tempo',
    desc: '5 km en zona de umbral',
    zone: 'Z4',
    enduranceBoost: 0,
    thresholdBoost: 0.15,
    vo2Boost: 0,
    fatigueCost: 6,
    formBonus: 1,
  },
  VO2_MAX: {
    name: 'VO₂',
    desc: '6x800 m a máxima intensidad',
    zone: 'Z5',
    enduranceBoost: 0,
    thresholdBoost: 0,
    vo2Boost: 0.2,
    fatigueCost: 8,
    formBonus: 1,
  },
  REST: {
    name: 'Descanso',
    desc: 'Recuperación activa',
    zone: 'Z1',
    enduranceBoost: 0,
    thresholdBoost: 0,
    vo2Boost: 0,
    fatigueCost: -15,
    formBonus: 0,
  },
};
