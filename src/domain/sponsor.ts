export type SponsorTier = 'LOCAL' | 'NATIONAL' | 'INTERNATIONAL' | 'ELITE';

export interface SponsorTierDef {
  tier: SponsorTier;
  name: string;
  monthlyPayment: number;
  minPrestige: number;
}

export interface ActiveSponsor {
  tier: SponsorTier;
  name: string;
  monthlyPayment: number;
  signedAt: string;
}

export const SPONSOR_TIERS: SponsorTierDef[] = [
  { tier: 'LOCAL', name: 'Marca Local', monthlyPayment: 100, minPrestige: 0 },
  { tier: 'NATIONAL', name: 'Marca Nacional', monthlyPayment: 500, minPrestige: 30 },
  { tier: 'INTERNATIONAL', name: 'Marca Internacional', monthlyPayment: 2000, minPrestige: 60 },
  { tier: 'ELITE', name: 'Marca Elite', monthlyPayment: 5000, minPrestige: 90 },
];

export function getAvailableSponsors(prestige: number): SponsorTierDef[] {
  return SPONSOR_TIERS.filter(s => s.minPrestige <= prestige);
}
