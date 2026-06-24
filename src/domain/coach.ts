export type StaffRole = 'COACH' | 'NUTRITIONIST' | 'PHYSIOTHERAPIST' | 'TRAINER' | 'AGENT';

export interface Staff {
  id: number;
  clubId: number | null;
  name: string;
  role: StaffRole;
  level: number;
  salary: number;
}

const FIRST_NAMES = ['Carlos', 'Ana', 'Juan', 'María', 'Pedro', 'Laura', 'James', 'Sarah', 'Kip', 'Naomi', 'Paolo', 'Yuki', 'Thomas', 'Helena'];
const LAST_NAMES = ['García', 'Rodríguez', 'Martínez', 'Smith', 'Johnson', 'Kiprop', 'Bekele', 'Rossi', 'Suzuki', 'Mueller', 'Dubois'];

export function generateStaffName(): string {
  return `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
}

export function getStaffCost(level: number): number {
  return [0, 200, 500, 1500, 5000][level] ?? 200;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
