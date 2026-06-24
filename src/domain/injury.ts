export const INJURY_NAMES = [
  'Sobrecarga muscular',
  'Tendinitis aquílea',
  'Distensión isquiotibial',
  'Contractura gemelar',
  'Fractura por estrés',
  'Fascitis plantar',
  'Síndrome rotuliano',
  'Periostitis tibial',
] as const;

export interface Injury {
  id: number;
  athleteId: number;
  name: string;
  severity: number;
  daysRemaining: number;
  createdAt: string;
}

const SEVERITY_MAP: Record<number, { label: string; days: number; speedPenalty: number; endurancePenalty: number }> = {
  1: { label: 'Leve', days: 3, speedPenalty: 5, endurancePenalty: 5 },
  2: { label: 'Moderada', days: 10, speedPenalty: 20, endurancePenalty: 15 },
  3: { label: 'Grave', days: 30, speedPenalty: 40, endurancePenalty: 30 },
};

export function getSeverityInfo(severity: number) {
  return SEVERITY_MAP[severity] ?? SEVERITY_MAP[1];
}
