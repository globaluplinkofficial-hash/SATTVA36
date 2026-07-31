export interface TeaItem {
  id: string;
  name: string;
  type: string;
  elevation: string;
  altitudeMeters?: number;
  elevationMeters: number;
  estate: string;
  region: string;
  notes: string;
  weight: string;
  price: number;
  image: string;
  liquor: string; // hex or rgb
  liquorColor: string; // "250,247,232"
  steepTemp: string; // "80°C / 176°F"
  steepTime: string; // "3 mins"
  steepTimeSeconds: number; // in seconds
  description: string;
  flavorProfile: {
    sweetness: number;
    body: number;
    aroma: number;
    astringency: number;
  };
  harvestSeason: string;
  flush: string;
  harvestMonth: string;
  span?: string;
}

export type TeaProduct = TeaItem;

export const TEAS: TeaProduct[] = [
  {
    id: 'silver-mist',
    name: 'Silver Mist',
    type: 'White Tea',
    elevation: '2,400 m',
    elevationMeters: 2400,
    altitudeMeters: 2400,
    estate: 'Ilam Highlands',
    region: 'Ilam, East Nepal',
    notes: 'Honeysuckle · Snow Pear · White Orchid',
    weight: '50 g',
    price: 32,
    image: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/4da9130ba_generated_828819eb.png',
    liquor: '#faf7e8',
    liquorColor: '250,247,232',
    steepTemp: '80°C / 176°F',
    steepTime: '3 mins',
    steepTimeSeconds: 180,
    description: 'Hand-harvested at dawn before the mountain cloud layer lifts. Delivers delicate white-orchid floral aromatics with a lingering dew-fresh snow pear finish.',
    flavorProfile: { sweetness: 90, body: 40, aroma: 98, astringency: 20 },
    harvestSeason: 'Spring First Flush',
    flush: 'First Flush',
    harvestMonth: 'April 2026',
    span: 'md:col-span-8',
  },
  {
    id: 'ruby-dablam',
    name: 'Ruby Dablam',
    type: 'Black Tea',
    elevation: '1,850 m',
    elevationMeters: 1850,
    altitudeMeters: 1850,
    estate: 'Dhankuta Slopes',
    region: 'Dhankuta, East Nepal',
    notes: 'Smoky · Dried Fig · Cacao',
    weight: '50 g',
    price: 28,
    image: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/e52eea4af_generated_eed00afc.png',
    liquor: '#78322a',
    liquorColor: '120,50,42',
    steepTemp: '95°C / 203°F',
    steepTime: '4 mins',
    steepTimeSeconds: 240,
    description: 'Sun-dried leaves rolled by hand along steep southern terraces. Rich mahogany liquor with deep malted fig and mountain pine notes.',
    flavorProfile: { sweetness: 60, body: 92, aroma: 85, astringency: 50 },
    harvestSeason: 'Autumn Harvest',
    flush: 'Autumnal Flush',
    harvestMonth: 'October 2025',
    span: 'md:col-span-4',
  },
  {
    id: 'amber-oolong',
    name: 'Amber Oolong',
    type: 'Oolong',
    elevation: '2,100 m',
    elevationMeters: 2100,
    altitudeMeters: 2100,
    estate: 'Taplejung Ridge',
    region: 'Taplejung, North Nepal',
    notes: 'Roasted Walnut · Wild Honey · Apricot',
    weight: '50 g',
    price: 36,
    image: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/5657860c2_generated_4dc2dcfc.png',
    liquor: '#c88a3e',
    liquorColor: '200,138,62',
    steepTemp: '88°C / 190°F',
    steepTime: '3.5 mins',
    steepTimeSeconds: 210,
    description: 'Lightly oxidized and charcoal-kissed at sub-zero mountain twilight. Silky, golden liquor with rich toasted stone-fruit tones.',
    flavorProfile: { sweetness: 82, body: 80, aroma: 92, astringency: 30 },
    harvestSeason: 'Summer Solstice',
    flush: 'Second Flush',
    harvestMonth: 'June 2025',
    span: 'md:col-span-4',
  },
  {
    id: 'everest-green',
    name: 'Everest Green',
    type: 'Green Tea',
    elevation: '2,200 m',
    elevationMeters: 2200,
    altitudeMeters: 2200,
    estate: 'Mustang Foothills',
    region: 'Mustang, West Nepal',
    notes: 'Fresh Pine · Wild Mint · Steamed Bamboo',
    weight: '50 g',
    price: 30,
    image: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/a88070f42_generated_c1cadb3b.png',
    liquor: '#d8e2be',
    liquorColor: '216,226,190',
    steepTemp: '75°C / 167°F',
    steepTime: '2 mins',
    steepTimeSeconds: 120,
    description: 'Pan-fired leaves gathered from wild tea trees nestled near glacial meltwaters. Crisp, vibrant, and mineral-rich with zero bitterness.',
    flavorProfile: { sweetness: 75, body: 50, aroma: 88, astringency: 40 },
    harvestSeason: 'Early Spring Flush',
    flush: 'First Flush',
    harvestMonth: 'March 2026',
    span: 'md:col-span-4',
  },
  {
    id: 'annapurna-gold',
    name: 'Annapurna Gold',
    type: 'Reserve Flight',
    elevation: '2,050 m',
    elevationMeters: 2050,
    altitudeMeters: 2050,
    estate: 'Panthar Valley',
    region: 'Panchthar, East Nepal',
    notes: 'Muscatel · Dried Peach · Wild Heather',
    weight: '50 g',
    price: 45,
    image: 'https://media.base44.com/images/public/6a6a1ee817c3737983c7373b/ce2467664_generated_22175b8a.png',
    liquor: '#b86a28',
    liquorColor: '184,106,40',
    steepTemp: '90°C / 194°F',
    steepTime: '3.5 mins',
    steepTimeSeconds: 210,
    description: 'An elusive micro-lot harvested exclusively during solstice morning mists. Ethereal muscatel sweetness with amber clarity.',
    flavorProfile: { sweetness: 95, body: 75, aroma: 96, astringency: 25 },
    harvestSeason: 'Winter Micro-lot',
    flush: 'Special Reserve',
    harvestMonth: 'November 2025',
    span: 'md:col-span-4',
  },
];

export const TEA_COLLECTION = TEAS;

export interface EstateLocation {
  id: string;
  name: string;
  region: string;
  elevation: string;
  altitudeMeters: number;
  baseTemp: number;
  condition: string;
  windSpeed: number;
  mistDensity: string;
  coordinates: string;
  soil: string;
  description: string;
}

export const ESTATES: EstateLocation[] = [
  {
    id: 'ilam',
    name: 'Ilam Highlands Estate',
    region: 'Ilam, Eastern Nepal',
    elevation: '2,400 m',
    altitudeMeters: 2400,
    baseTemp: 12,
    condition: 'Dense Fog · Dew-Fresh',
    windSpeed: 9,
    mistDensity: 'High (85%)',
    coordinates: '26.9100° N, 87.9272° E',
    soil: 'Rich Organic Volcanic Silt',
    description: 'The crowning micro-estate of Sangri-La. Shrouded in alpine mist for 200 days a year, allowing slow chlorophyll accumulation and unmatched floral sweetness.'
  },
  {
    id: 'taplejung',
    name: 'Taplejung Ridge',
    region: 'Taplejung, North Nepal',
    elevation: '2,100 m',
    altitudeMeters: 2100,
    baseTemp: 7,
    condition: 'Crisp Alpine Wind',
    windSpeed: 18,
    mistDensity: 'Moderate (60%)',
    coordinates: '27.3500° N, 87.6667° E',
    soil: 'Glacial Mineral Slate',
    description: 'Clinging to steep granite ridges facing Kanchenjunga. Frigid night temperatures yield deeply concentrated polyphenols and honeyed aromatics.'
  },
  {
    id: 'dhankuta',
    name: 'Dhankuta Slopes',
    region: 'Dhankuta, East Nepal',
    elevation: '1,850 m',
    altitudeMeters: 1850,
    baseTemp: 15,
    condition: 'Sunny · Valley Mist',
    windSpeed: 11,
    mistDensity: 'Light (45%)',
    coordinates: '26.9833° N, 87.3333° E',
    soil: 'Loamy Himalayan Terrace',
    description: 'Sun-drenched southern terraced gardens that catch early morning mountain light. Renowned for full-bodied black teas with rich malt and cocoa finishes.'
  },
  {
    id: 'mustang',
    name: 'Mustang Foothills',
    region: 'Mustang Valley, West Nepal',
    elevation: '2,200 m',
    altitudeMeters: 2200,
    baseTemp: 5,
    condition: 'Clear · Cold Air',
    windSpeed: 22,
    mistDensity: 'Sparse (30%)',
    coordinates: '28.9986° N, 83.8473° E',
    soil: 'High Desert Sandy Loam',
    description: 'Extreme altitude gardens irrigated directly by Annapurna glacial meltwaters. Produces rare pan-fired greens with distinctive minty pine notes.'
  },
  {
    id: 'panthar',
    name: 'Panchthar Valley',
    region: 'Panchthar, East Nepal',
    elevation: '2,050 m',
    altitudeMeters: 2050,
    baseTemp: 10,
    condition: 'Moist Pine Breeze',
    windSpeed: 14,
    mistDensity: 'Heavy (75%)',
    coordinates: '27.1333° N, 87.8333° E',
    soil: 'Humus-Rich Forest Soil',
    description: 'Surrounded by ancient rhododendron forests. The unique microclimate creates exceptional muscatel and wild heather flavor notes.'
  }
];

export interface RitualStep {
  num: string;
  title: string;
  subtitle: string;
  body: string;
}

export const RITUAL_STEPS: RitualStep[] = [
  {
    num: '01',
    title: 'Single-Origin Altitude Pluck',
    subtitle: 'Extreme High-Altitude Growth',
    body: 'At 1,850 to 2,400 meters, ultra-thin air and dramatic day-night temperature swings force the tea bush to grow slowly, storing concentrated natural sugars and floral essential oils.'
  },
  {
    num: '02',
    title: 'Dawn Hand-Selection',
    subtitle: 'Two Leaves & A Bud',
    body: 'Local master harvesters pluck only the youngest tender terminal buds before the morning dew evaporates, protecting volatile aromatics from sun breakdown.'
  },
  {
    num: '03',
    title: 'Precision Temperature Steep',
    subtitle: 'Pure Mountain Water Extraction',
    body: 'Steeped in spring water heated precisely to match leaf oxidation (75°C to 95°C), unleashing a luminous, crystal-clear liquor with zero astringent bite.'
  }
];

export type BasecampLocation = EstateLocation;
export const BASECAMP_LOCATIONS = ESTATES;

