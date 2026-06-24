export interface NewsItem {
  id: number;
  day: number;
  month: number;
  year: number;
  text: string;
  type: 'RECORD' | 'TALENT' | 'INJURY' | 'RACE' | 'TRANSFER' | 'GENERAL';
}

const NEWS_TEMPLATES: { type: NewsItem['type']; templates: string[] }[] = [
  {
    type: 'RECORD',
    templates: [
      'Récord nacional de {distance} roto por {name}',
      '{name} establece nueva marca en {distance}',
      'Impresionante récord en {distance} por {name}',
    ],
  },
  {
    type: 'TALENT',
    templates: [
      'Nuevo talento aparece en {country}',
      'Joven promesa del atletismo en {country}',
      '{name} es la nueva promesa del running en {country}',
    ],
  },
  {
    type: 'INJURY',
    templates: [
      '{name} sufre lesión y estará fuera un mes',
      'El corredor {name} se lesiona en entrenamiento',
      '{name} baja por lesión las próximas semanas',
    ],
  },
  {
    type: 'TRANSFER',
    templates: [
      '{name} ficha por {club} por una temporada',
      '{club} refuerza su plantilla con {name}',
      'Movimiento en el mercado: {name} a {club}',
    ],
  },
  {
    type: 'RACE',
    templates: [
      'Emocionante carrera de {distance} en {city}',
      '{name} gana la carrera de {distance} en {city}',
      'Gran actuación de {name} en {distance}',
    ],
  },
  {
    type: 'GENERAL',
    templates: [
      'El atletismo sigue creciendo en popularidad',
      'Nuevas instalaciones deportivas inauguradas',
      'Se anuncian mejoras en el calendario competitivo',
      'Temporada de carreras en pleno apogeo',
    ],
  },
];

const FAKE_NAMES = [
  'Kipchoge Kiprop', 'Haile Bekele', 'Eliud Tadese', 'Kenenisa Kimeli',
  'Mo Farah', 'Tadese Kipsang', 'Zersenay Rupp', 'Carlos García',
  'Miguel Rodríguez', 'Pedro Martínez', 'Juan López', 'Hiroshi Tanaka',
  'Samuel Waweru', 'John Korir', 'David Cheruiyot', 'Joseph Mutai',
];

const FAKE_COUNTRIES = ['Kenia', 'Etiopía', 'Uganda', 'España', 'Japón', 'EE.UU.', 'Reino Unido'];
const FAKE_CITIES = ['Nairobi', 'Adís Abeba', 'Kampala', 'Madrid', 'Tokio', 'Boston', 'Londres'];
const FAKE_CLUBS = ['Nairobi AC', 'Addis Athletics', 'Boston Track Club', 'London Athletics', 'Tokyo Running Club'];

export function generateNews(id: number, day: number, month: number, year: number): NewsItem {
  const pool = NEWS_TEMPLATES;
  const cat = pool[Math.floor(Math.random() * pool.length)];
  const template = cat.templates[Math.floor(Math.random() * cat.templates.length)];
  const text = template
    .replace('{name}', FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)])
    .replace('{country}', FAKE_COUNTRIES[Math.floor(Math.random() * FAKE_COUNTRIES.length)])
    .replace('{club}', FAKE_CLUBS[Math.floor(Math.random() * FAKE_CLUBS.length)])
    .replace('{city}', FAKE_CITIES[Math.floor(Math.random() * FAKE_CITIES.length)])
    .replace('{distance}', ['3K', '5K', '10K', '21K', 'Maratón'][Math.floor(Math.random() * 5)]);

  return { id, day, month, year, text, type: cat.type };
}
