export type Continent = 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania';

export interface Visit {
  name: string;
  /** ISO 3166-1 numeric code, matching the ids in world-atlas. */
  id: string;
  flag: string;
  continent: Continent;
  /** Optional, not displayed yet. */
  year?: number;
  note?: string;
  /** Draw a marker on the map for countries too small to see at world scale. */
  marker?: boolean;
}

export const UN_COUNTRY_COUNT = 195;

export const visits: Visit[] = [
  { name: 'Japan', id: '392', flag: '🇯🇵', continent: 'Asia' },
  { name: 'South Korea', id: '410', flag: '🇰🇷', continent: 'Asia' },
  { name: 'India', id: '356', flag: '🇮🇳', continent: 'Asia' },
  { name: 'China', id: '156', flag: '🇨🇳', continent: 'Asia' },
  { name: 'Qatar', id: '634', flag: '🇶🇦', continent: 'Asia', marker: true },
  { name: 'United Arab Emirates', id: '784', flag: '🇦🇪', continent: 'Asia' },
  { name: 'Turkey', id: '792', flag: '🇹🇷', continent: 'Asia' },
  { name: 'Finland', id: '246', flag: '🇫🇮', continent: 'Europe' },
  { name: 'Estonia', id: '233', flag: '🇪🇪', continent: 'Europe', marker: true },
  { name: 'Iceland', id: '352', flag: '🇮🇸', continent: 'Europe' },
  { name: 'Russia', id: '643', flag: '🇷🇺', continent: 'Europe' },
  { name: 'Greece', id: '300', flag: '🇬🇷', continent: 'Europe' },
  { name: 'Italy', id: '380', flag: '🇮🇹', continent: 'Europe' },
  { name: 'Spain', id: '724', flag: '🇪🇸', continent: 'Europe' },
  { name: 'Portugal', id: '620', flag: '🇵🇹', continent: 'Europe' },
  { name: 'France', id: '250', flag: '🇫🇷', continent: 'Europe' },
  { name: 'Canada', id: '124', flag: '🇨🇦', continent: 'North America' },
  { name: 'Mexico', id: '484', flag: '🇲🇽', continent: 'North America' },
  { name: 'Cuba', id: '192', flag: '🇨🇺', continent: 'North America' },
  { name: 'Guatemala', id: '320', flag: '🇬🇹', continent: 'North America' },
  { name: 'Colombia', id: '170', flag: '🇨🇴', continent: 'South America' },
  { name: 'Peru', id: '604', flag: '🇵🇪', continent: 'South America' },
  { name: 'Brazil', id: '076', flag: '🇧🇷', continent: 'South America' },
  { name: 'Fiji', id: '242', flag: '🇫🇯', continent: 'Oceania', marker: true },
];

export const continentOrder: Continent[] = [
  'North America',
  'South America',
  'Europe',
  'Asia',
  'Oceania',
];
