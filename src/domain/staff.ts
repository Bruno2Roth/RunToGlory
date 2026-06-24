export type StaffType = 'COACH' | 'NUTRITIONIST' | 'PHYSIO';

export interface StaffDef {
  type: StaffType;
  name: string;
  desc: string;
  hireCost: number;
  monthlySalary: number;
  effect: string;
}

export interface HiredStaff {
  id: number;
  type: StaffType;
  hiredAt: string;
}

export const STAFF_DEFS: Record<StaffType, StaffDef> = {
  COACH: {
    type: 'COACH',
    name: 'Entrenador',
    desc: 'Mejora la velocidad un 10%',
    hireCost: 200,
    monthlySalary: 50,
    effect: 'Velocidad +10%',
  },
  NUTRITIONIST: {
    type: 'NUTRITIONIST',
    name: 'Nutricionista',
    desc: 'Mejora la recuperación un 15%',
    hireCost: 150,
    monthlySalary: 40,
    effect: 'Recuperación +15%',
  },
  PHYSIO: {
    type: 'PHYSIO',
    name: 'Fisioterapeuta',
    desc: 'Reduce el riesgo de lesión un 20%',
    hireCost: 250,
    monthlySalary: 60,
    effect: 'Riesgo lesión -20%',
  },
};
