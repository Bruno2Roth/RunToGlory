export interface Country {
  id: number;
  name: string;
  runningLevel: number;
  popularity: number;
}

export const COUNTRIES: Country[] = [
  { id: 1, name: 'Kenia', runningLevel: 99, popularity: 90 },
  { id: 2, name: 'Etiopía', runningLevel: 98, popularity: 88 },
  { id: 3, name: 'Uganda', runningLevel: 85, popularity: 70 },
  { id: 4, name: 'Estados Unidos', runningLevel: 85, popularity: 75 },
  { id: 5, name: 'Canadá', runningLevel: 70, popularity: 60 },
  { id: 6, name: 'España', runningLevel: 80, popularity: 65 },
  { id: 7, name: 'Francia', runningLevel: 75, popularity: 60 },
  { id: 8, name: 'Italia', runningLevel: 70, popularity: 55 },
  { id: 9, name: 'Alemania', runningLevel: 70, popularity: 50 },
  { id: 10, name: 'Reino Unido', runningLevel: 78, popularity: 60 },
  { id: 11, name: 'Japón', runningLevel: 80, popularity: 65 },
  { id: 12, name: 'Australia', runningLevel: 68, popularity: 55 },
  { id: 13, name: 'Argentina', runningLevel: 55, popularity: 45 },
  { id: 14, name: 'Brasil', runningLevel: 50, popularity: 40 },
  { id: 15, name: 'México', runningLevel: 50, popularity: 40 },
  { id: 16, name: 'Marruecos', runningLevel: 60, popularity: 50 },
  { id: 17, name: 'Sudáfrica', runningLevel: 55, popularity: 45 },
  { id: 18, name: 'Nueva Zelanda', runningLevel: 55, popularity: 45 },
  { id: 19, name: 'Países Bajos', runningLevel: 60, popularity: 45 },
  { id: 20, name: 'Suecia', runningLevel: 55, popularity: 40 },
];

export function getCountry(id: number): Country | undefined {
  return COUNTRIES.find(c => c.id === id);
}
