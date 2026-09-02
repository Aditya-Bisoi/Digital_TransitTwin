// Places & POI Categorization Utility for Google Maps-Style Live Map Display

export interface PlaceCategoryInfo {
  type: 'AIRPORT' | 'STATION' | 'HOSPITAL' | 'TEMPLE' | 'UNIVERSITY' | 'PARK' | 'STADIUM' | 'MALL' | 'TERMINAL' | 'SQUARE' | 'STOP';
  label: string;
  emoji: string;
  iconName: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  pinBg: string;
  badgeBg: string;
  isMajor: boolean;
}

export interface LandmarkPOI {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  category: PlaceCategoryInfo['type'];
  description?: string;
  isAccessible?: boolean;
}

export interface DefaultStop {
  id: number;
  name: string;
  lat: number;
  lon: number;
  capacity?: number;
  is_accessible?: boolean;
}

export interface DefaultBus {
  identifier: string;
  vehicle_type: string;
  route_id: number;
  route_name: string;
  lat: number;
  lon: number;
  speed_kmh: number;
  speed_ms: number;
  heading_deg: number;
  occupancy: number;
  capacity: number;
  status: string;
  distance_to_next_stop_m?: number | null;
  current_stop: { id: number; name: string; lat: number; lon: number } | null;
  next_stop: { id: number; name: string; lat: number; lon: number } | null;
  upcoming_stops: Array<{ id: number; name: string; lat: number; lon: number }>;
  route_stops: Array<{ id: number; name: string; lat: number; lon: number }>;
  route_coordinates?: [number, number][];
}

export function categorizePlace(name: string): PlaceCategoryInfo {
  const n = (name || '').toLowerCase();

  // 1. Airport
  if (n.includes('airport') || n.includes('biju patnaik international') || n.includes('aerodrome')) {
    return {
      type: 'AIRPORT',
      label: 'International Airport',
      emoji: '✈️',
      iconName: 'Plane',
      bgColor: 'bg-blue-600',
      textColor: 'text-blue-100',
      borderColor: 'border-blue-400',
      pinBg: 'bg-blue-600 text-white',
      badgeBg: 'bg-blue-950/90 text-blue-300 border-blue-500/50',
      isMajor: true,
    };
  }

  // 2. Train Station
  if (n.includes('railway station') || n.includes('train station') || n.includes('master canteen') || n.includes('station square')) {
    return {
      type: 'STATION',
      label: 'Central Railway Hub',
      emoji: '🚆',
      iconName: 'TrainTrack',
      bgColor: 'bg-amber-600',
      textColor: 'text-amber-100',
      borderColor: 'border-amber-400',
      pinBg: 'bg-amber-600 text-white',
      badgeBg: 'bg-amber-950/90 text-amber-300 border-amber-500/50',
      isMajor: true,
    };
  }

  // 3. Hospital / Medical
  if (n.includes('hospital') || n.includes('aiims') || n.includes('sum') || n.includes('capital hospital') || n.includes('apollo') || n.includes('medical') || n.includes('sishu bhawan')) {
    return {
      type: 'HOSPITAL',
      label: 'Hospital & Medical Center',
      emoji: '🏥',
      iconName: 'Cross',
      bgColor: 'bg-rose-600',
      textColor: 'text-rose-100',
      borderColor: 'border-rose-400',
      pinBg: 'bg-rose-600 text-white',
      badgeBg: 'bg-rose-950/90 text-rose-300 border-rose-500/50',
      isMajor: true,
    };
  }

  // 4. Temple / Heritage / Monument
  if (n.includes('temple') || n.includes('lingaraj') || n.includes('konark') || n.includes('mandir') || n.includes('dhauli') || n.includes('caves') || n.includes('khandagiri') || n.includes('udayagiri') || n.includes('old town') || n.includes('kakatpur')) {
    return {
      type: 'TEMPLE',
      label: 'Heritage & Spiritual Landmark',
      emoji: '🏛️',
      iconName: 'Landmark',
      bgColor: 'bg-purple-600',
      textColor: 'text-purple-100',
      borderColor: 'border-purple-400',
      pinBg: 'bg-purple-600 text-white',
      badgeBg: 'bg-purple-950/90 text-purple-300 border-purple-500/50',
      isMajor: true,
    };
  }

  // 5. University / College / Tech Park
  if (n.includes('university') || n.includes('kiit') || n.includes('vani vihar') || n.includes('infocity') || n.includes('college') || n.includes('campus') || n.includes('soa') || n.includes('silicon')) {
    return {
      type: 'UNIVERSITY',
      label: 'University & Tech Hub',
      emoji: '🎓',
      iconName: 'GraduationCap',
      bgColor: 'bg-indigo-600',
      textColor: 'text-indigo-100',
      borderColor: 'border-indigo-400',
      pinBg: 'bg-indigo-600 text-white',
      badgeBg: 'bg-indigo-950/90 text-indigo-300 border-indigo-500/50',
      isMajor: true,
    };
  }

  // 6. Zoo / Parks & Wildlife
  if (n.includes('zoo') || n.includes('nandankanan') || n.includes('park') || n.includes('botanical') || n.includes('sanctuary') || n.includes('chandaka') || n.includes('ekamra kanan')) {
    return {
      type: 'PARK',
      label: 'Zoo & Botanical Park',
      emoji: '🌳',
      iconName: 'Trees',
      bgColor: 'bg-emerald-600',
      textColor: 'text-emerald-100',
      borderColor: 'border-emerald-400',
      pinBg: 'bg-emerald-600 text-white',
      badgeBg: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/50',
      isMajor: true,
    };
  }

  // 7. Stadium / Sports
  if (n.includes('stadium') || n.includes('kalinga stadium') || n.includes('sports')) {
    return {
      type: 'STADIUM',
      label: 'Sports Stadium Arena',
      emoji: '🏟️',
      iconName: 'Trophy',
      bgColor: 'bg-teal-600',
      textColor: 'text-teal-100',
      borderColor: 'border-teal-400',
      pinBg: 'bg-teal-600 text-white',
      badgeBg: 'bg-teal-950/90 text-teal-300 border-teal-500/50',
      isMajor: true,
    };
  }

  // 8. Shopping & Commercial
  if (n.includes('mall') || n.includes('esplanade') || n.includes('market') || n.includes('bapuji') || n.includes('plaza') || n.includes('commercial')) {
    return {
      type: 'MALL',
      label: 'Commercial & Shopping Center',
      emoji: '🛍️',
      iconName: 'ShoppingBag',
      bgColor: 'bg-pink-600',
      textColor: 'text-pink-100',
      borderColor: 'border-pink-400',
      pinBg: 'bg-pink-600 text-white',
      badgeBg: 'bg-pink-950/90 text-pink-300 border-pink-500/50',
      isMajor: false,
    };
  }

  // 9. Major Inter-State Bus Terminals & Interchanges
  if (n.includes('isbt') || n.includes('baramunda') || n.includes('badambadi') || n.includes('bus stand') || n.includes('terminal')) {
    return {
      type: 'TERMINAL',
      label: 'Major Bus Terminal & ISBT',
      emoji: '🚏',
      iconName: 'Bus',
      bgColor: 'bg-cyan-600',
      textColor: 'text-cyan-100',
      borderColor: 'border-cyan-400',
      pinBg: 'bg-cyan-600 text-white',
      badgeBg: 'bg-cyan-950/90 text-cyan-300 border-cyan-500/50',
      isMajor: true,
    };
  }

  // 10. Major Squares / Junctions
  if (n.includes('square') || n.includes('chowk') || n.includes('vihar') || n.includes('nagar') || n.includes('rajmahal') || n.includes('jaydev') || n.includes('acharya') || n.includes('patia') || n.includes('kalpana') || n.includes('rasulgarh') || n.includes('damana') || n.includes('ag square')) {
    return {
      type: 'SQUARE',
      label: 'Major City Junction',
      emoji: '🧭',
      iconName: 'Compass',
      bgColor: 'bg-sky-700',
      textColor: 'text-sky-100',
      borderColor: 'border-sky-400',
      pinBg: 'bg-sky-600 text-white',
      badgeBg: 'bg-zinc-900/90 text-sky-300 border-sky-500/40',
      isMajor: true,
    };
  }

  // 11. Standard Transit Stop
  return {
    type: 'STOP',
    label: 'Mo Bus Transit Stop',
    emoji: '📍',
    iconName: 'MapPin',
    bgColor: 'bg-slate-700',
    textColor: 'text-slate-200',
    borderColor: 'border-slate-500',
    pinBg: 'bg-slate-700 text-white',
    badgeBg: 'bg-zinc-900/90 text-zinc-300 border-zinc-700/50',
    isMajor: false,
  };
}

// Complete Bhubaneswar & Greater Capital Region Mo Bus Network Stops
export const DEFAULT_BHUBANESWAR_STOPS: DefaultStop[] = [
  // ── Central Bhubaneswar Transit Corridor ──
  { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430, capacity: 300, is_accessible: true },
  { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408, capacity: 280, is_accessible: true },
  { id: 103, name: "Rajmahal Square", lat: 20.2764, lon: 85.8405, capacity: 200, is_accessible: true },
  { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399, capacity: 180, is_accessible: true },
  { id: 105, name: "Vani Vihar (Utkal University)", lat: 20.2897, lon: 85.8398, capacity: 220, is_accessible: true },
  { id: 106, name: "Acharya Vihar", lat: 20.2960, lon: 85.8380, capacity: 190, is_accessible: true },
  { id: 107, name: "Jaydev Vihar Square", lat: 20.2982, lon: 85.8256, capacity: 240, is_accessible: true },
  { id: 108, name: "Kalinga Hospital", lat: 20.3010, lon: 85.8173, capacity: 160, is_accessible: true },
  { id: 109, name: "Patia Square", lat: 20.3120, lon: 85.8162, capacity: 210, is_accessible: true },
  { id: 110, name: "Infocity IT Corridor", lat: 20.3222, lon: 85.8170, capacity: 250, is_accessible: true },
  { id: 111, name: "Biju Patnaik Airport (BBI)", lat: 20.2544, lon: 85.8175, capacity: 260, is_accessible: true },
  { id: 112, name: "Khandagiri Square", lat: 20.2550, lon: 85.7875, capacity: 180, is_accessible: true },
  { id: 113, name: "Baramunda ISBT", lat: 20.2665, lon: 85.7979, capacity: 350, is_accessible: true },
  { id: 114, name: "Sishu Bhawan Square", lat: 20.2736, lon: 85.8310, capacity: 150, is_accessible: true },
  { id: 115, name: "Ram Mandir Janpath", lat: 20.2880, lon: 85.8400, capacity: 170, is_accessible: true },
  { id: 116, name: "Nandankanan Road", lat: 20.3260, lon: 85.8240, capacity: 150, is_accessible: true },
  { id: 117, name: "Nandankanan Zoo", lat: 20.3950, lon: 85.8240, capacity: 280, is_accessible: true },
  { id: 118, name: "KIIT University Square", lat: 20.3536, lon: 85.8209, capacity: 230, is_accessible: true },
  { id: 119, name: "Chandaka Forest Reserve", lat: 20.3550, lon: 85.7900, capacity: 100, is_accessible: false },
  { id: 120, name: "Kalinga Nagar", lat: 20.3100, lon: 85.8400, capacity: 140, is_accessible: true },
  { id: 121, name: "Rasulgarh Square", lat: 20.2950, lon: 85.8610, capacity: 260, is_accessible: true },
  { id: 122, name: "Phulnakhara Junction", lat: 20.3600, lon: 85.8600, capacity: 160, is_accessible: true },
  { id: 124, name: "AIIMS Hospital Bhubaneswar", lat: 20.2395, lon: 85.7743, capacity: 270, is_accessible: true },
  { id: 125, name: "Kalpana Square", lat: 20.2500, lon: 85.8040, capacity: 190, is_accessible: true },
  { id: 126, name: "Unit 9 (PMG Square)", lat: 20.2603, lon: 85.8393, capacity: 180, is_accessible: true },
  { id: 127, name: "Pokhariput", lat: 20.2380, lon: 85.7920, capacity: 140, is_accessible: true },
  { id: 130, name: "Damana Square", lat: 20.3000, lon: 85.8360, capacity: 170, is_accessible: true },
  { id: 131, name: "SUM Hospital Campus", lat: 20.3630, lon: 85.8207, capacity: 210, is_accessible: true },
  { id: 132, name: "Capital Hospital Unit 6", lat: 20.2700, lon: 85.8415, capacity: 180, is_accessible: true },
  { id: 133, name: "Lingaraj Temple Old Town", lat: 20.2385, lon: 85.8335, capacity: 250, is_accessible: false },
  { id: 134, name: "Saheed Nagar Market", lat: 20.2930, lon: 85.8470, capacity: 160, is_accessible: true },
  { id: 135, name: "Mancheswar Industrial Estate", lat: 20.3100, lon: 85.8700, capacity: 150, is_accessible: true },
  { id: 136, name: "Nayapalli Behera Sahi", lat: 20.2990, lon: 85.8100, capacity: 140, is_accessible: true },

  // ── 1. 🏛️ Cuttack Millennium City Corridor (Routes 10 & 11) ──
  { id: 123, name: "Cuttack Badambadi Bus Stand", lat: 20.4625, lon: 85.8830, capacity: 300, is_accessible: true },
  { id: 140, name: "SCB Medical College & Hospital Cuttack", lat: 20.4770, lon: 85.8920, capacity: 280, is_accessible: true },
  { id: 141, name: "Orissa High Court Cuttack", lat: 20.4850, lon: 85.8650, capacity: 220, is_accessible: true },
  { id: 142, name: "Trisulia Square (Netaji Setu)", lat: 20.4150, lon: 85.8420, capacity: 240, is_accessible: true },
  { id: 143, name: "CDA Sector 9 Cuttack", lat: 20.4680, lon: 85.8450, capacity: 200, is_accessible: true },

  // ── 2. 🛕 Puri Coastal Corridor (Route 50 & Express) ──
  { id: 144, name: "Dhauli Shanti Stupa", lat: 20.1920, lon: 85.8390, capacity: 200, is_accessible: true },
  { id: 137, name: "Pipili Toll Square", lat: 20.1170, lon: 85.8310, capacity: 180, is_accessible: true },
  { id: 145, name: "Sakhigopal Temple Square", lat: 19.9520, lon: 85.8240, capacity: 220, is_accessible: true },
  { id: 138, name: "Puri Bus Stand (Jagannath Temple)", lat: 19.8134, lon: 85.8312, capacity: 350, is_accessible: true },
  { id: 146, name: "Puri Swargadwar Sea Beach", lat: 19.7980, lon: 85.8200, capacity: 300, is_accessible: true },

  // ── 3. ☀️ Konark Marine Drive Corridor (Route 70) ──
  { id: 139, name: "Konark Sun Temple Square", lat: 19.8876, lon: 86.0945, capacity: 300, is_accessible: true },
  { id: 150, name: "Chandrabhaga Sea Beach Konark", lat: 19.8780, lon: 86.1120, capacity: 250, is_accessible: true },

  // ── 4. 🎓 Khordha, IIT & Educational Corridor (Route 20) ──
  { id: 147, name: "IIT Bhubaneswar (Arugul Campus)", lat: 20.1480, lon: 85.6710, capacity: 260, is_accessible: true },
  { id: 148, name: "NISER Campus Jatni", lat: 20.1600, lon: 85.6880, capacity: 240, is_accessible: true },
  { id: 128, name: "Jatni Railway Gate", lat: 20.1660, lon: 85.7144, capacity: 180, is_accessible: true },
  { id: 129, name: "Khordha Bus Stand", lat: 20.1820, lon: 85.6210, capacity: 250, is_accessible: true },
  { id: 149, name: "Khordha District Collectorate", lat: 20.1890, lon: 85.6180, capacity: 200, is_accessible: true },
];

// Active Mo Bus Fleet (Real-time tracking simulation)
export const DEFAULT_MO_BUSES: DefaultBus[] = [
  {
    identifier: "BUS-R9-01",
    vehicle_type: "ELECTRIC_AC",
    route_id: 9,
    route_name: "Route 9: Station ⇄ Patia / Infocity",
    lat: 20.2850,
    lon: 85.8398,
    speed_kmh: 38,
    speed_ms: 10.5,
    heading_deg: 15,
    occupancy: 28,
    capacity: 45,
    status: "ACTIVE",
    distance_to_next_stop_m: 450,
    current_stop: { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399 },
    next_stop: { id: 105, name: "Vani Vihar (Utkal University)", lat: 20.2897, lon: 85.8398 },
    upcoming_stops: [
      { id: 105, name: "Vani Vihar (Utkal University)", lat: 20.2897, lon: 85.8398 },
      { id: 106, name: "Acharya Vihar", lat: 20.2960, lon: 85.8380 },
      { id: 107, name: "Jaydev Vihar Square", lat: 20.2982, lon: 85.8256 },
      { id: 109, name: "Patia Square", lat: 20.3120, lon: 85.8162 },
      { id: 110, name: "Infocity IT Corridor", lat: 20.3222, lon: 85.8170 }
    ],
    route_stops: [
      { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430 },
      { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
      { id: 103, name: "Rajmahal Square", lat: 20.2764, lon: 85.8405 },
      { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399 },
      { id: 105, name: "Vani Vihar", lat: 20.2897, lon: 85.8398 },
      { id: 106, name: "Acharya Vihar", lat: 20.2960, lon: 85.8380 },
      { id: 107, name: "Jaydev Vihar Square", lat: 20.2982, lon: 85.8256 },
      { id: 108, name: "Kalinga Hospital", lat: 20.3010, lon: 85.8173 },
      { id: 109, name: "Patia Square", lat: 20.3120, lon: 85.8162 },
      { id: 110, name: "Infocity", lat: 20.3222, lon: 85.8170 }
    ],
    route_coordinates: [
      [85.8430, 20.2707], [85.8408, 20.2725], [85.8405, 20.2764],
      [85.8399, 20.2820], [85.8398, 20.2897], [85.8380, 20.2960],
      [85.8256, 20.2982], [85.8173, 20.3010], [85.8162, 20.3120], [85.8170, 20.3222]
    ]
  },
  {
    identifier: "BUS-R10-01",
    vehicle_type: "STANDARD_DIESEL",
    route_id: 10,
    route_name: "Route 10: Airport ⇄ Nandankanan Zoo",
    lat: 20.2620,
    lon: 85.7940,
    speed_kmh: 42,
    speed_ms: 11.6,
    heading_deg: 45,
    occupancy: 34,
    capacity: 50,
    status: "ACTIVE",
    distance_to_next_stop_m: 600,
    current_stop: { id: 112, name: "Khandagiri Square", lat: 20.2550, lon: 85.7875 },
    next_stop: { id: 113, name: "Baramunda ISBT", lat: 20.2665, lon: 85.7979 },
    upcoming_stops: [
      { id: 113, name: "Baramunda ISBT", lat: 20.2665, lon: 85.7979 },
      { id: 114, name: "Sishu Bhawan Square", lat: 20.2736, lon: 85.8310 },
      { id: 115, name: "Ram Mandir", lat: 20.2880, lon: 85.8400 },
      { id: 107, name: "Jaydev Vihar Square", lat: 20.2982, lon: 85.8256 },
      { id: 117, name: "Nandankanan Zoo", lat: 20.3950, lon: 85.8240 }
    ],
    route_stops: [
      { id: 111, name: "Biju Patnaik Airport", lat: 20.2544, lon: 85.8175 },
      { id: 112, name: "Khandagiri Square", lat: 20.2550, lon: 85.7875 },
      { id: 113, name: "Baramunda ISBT", lat: 20.2665, lon: 85.7979 },
      { id: 114, name: "Sishu Bhawan Square", lat: 20.2736, lon: 85.8310 },
      { id: 103, name: "Rajmahal Square", lat: 20.2764, lon: 85.8405 },
      { id: 115, name: "Ram Mandir", lat: 20.2880, lon: 85.8400 },
      { id: 107, name: "Jaydev Vihar Square", lat: 20.2982, lon: 85.8256 },
      { id: 117, name: "Nandankanan Zoo", lat: 20.3950, lon: 85.8240 }
    ],
    route_coordinates: [
      [85.8175, 20.2544], [85.7875, 20.2550], [85.7979, 20.2665],
      [85.8310, 20.2736], [85.8405, 20.2764], [85.8400, 20.2880],
      [85.8256, 20.2982], [85.8240, 20.3260], [85.8240, 20.3950]
    ]
  },
  {
    identifier: "BUS-R11-02",
    vehicle_type: "ELECTRIC_AC",
    route_id: 11,
    route_name: "Route 11: Railway Station ⇄ KIIT / Nandankanan",
    lat: 20.3350,
    lon: 85.8185,
    speed_kmh: 35,
    speed_ms: 9.7,
    heading_deg: 10,
    occupancy: 21,
    capacity: 45,
    status: "ACTIVE",
    distance_to_next_stop_m: 800,
    current_stop: { id: 109, name: "Patia Square", lat: 20.3120, lon: 85.8162 },
    next_stop: { id: 118, name: "KIIT University Square", lat: 20.3536, lon: 85.8209 },
    upcoming_stops: [
      { id: 118, name: "KIIT University Square", lat: 20.3536, lon: 85.8209 },
      { id: 117, name: "Nandankanan Zoo", lat: 20.3950, lon: 85.8240 }
    ],
    route_stops: [
      { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430 },
      { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
      { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399 },
      { id: 109, name: "Patia Square", lat: 20.3120, lon: 85.8162 },
      { id: 118, name: "KIIT Square", lat: 20.3536, lon: 85.8209 },
      { id: 117, name: "Nandankanan Zoo", lat: 20.3950, lon: 85.8240 }
    ],
    route_coordinates: [
      [85.8430, 20.2707], [85.8408, 20.2725], [85.8399, 20.2820],
      [85.8162, 20.3120], [85.8209, 20.3536], [85.8240, 20.3950]
    ]
  },
  {
    identifier: "BUS-R19-01",
    vehicle_type: "ELECTRIC_AC",
    route_id: 19,
    route_name: "Route 19: AIIMS ⇄ Rasulgarh / Cuttack",
    lat: 20.2580,
    lon: 85.8250,
    speed_kmh: 46,
    speed_ms: 12.8,
    heading_deg: 60,
    occupancy: 39,
    capacity: 50,
    status: "ACTIVE",
    distance_to_next_stop_m: 520,
    current_stop: { id: 125, name: "Kalpana Square", lat: 20.2500, lon: 85.8040 },
    next_stop: { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
    upcoming_stops: [
      { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
      { id: 105, name: "Vani Vihar", lat: 20.2897, lon: 85.8398 },
      { id: 121, name: "Rasulgarh", lat: 20.2950, lon: 85.8610 },
      { id: 123, name: "Cuttack Badambadi", lat: 20.4625, lon: 85.8830 }
    ],
    route_stops: [
      { id: 124, name: "AIIMS Bhubaneswar", lat: 20.2395, lon: 85.7743 },
      { id: 125, name: "Kalpana Square", lat: 20.2500, lon: 85.8040 },
      { id: 126, name: "Unit 9 (PMG)", lat: 20.2603, lon: 85.8393 },
      { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
      { id: 105, name: "Vani Vihar", lat: 20.2897, lon: 85.8398 },
      { id: 121, name: "Rasulgarh", lat: 20.2950, lon: 85.8610 },
      { id: 123, name: "Cuttack Badambadi", lat: 20.4625, lon: 85.8830 }
    ],
    route_coordinates: [
      [85.7743, 20.2395], [85.8040, 20.2500], [85.8393, 20.2603],
      [85.8408, 20.2725], [85.8398, 20.2897], [85.8610, 20.2950], [85.8830, 20.4625]
    ]
  },
  {
    identifier: "BUS-R23-03",
    vehicle_type: "STANDARD_DIESEL",
    route_id: 23,
    route_name: "Route 23: Station ⇄ SUM Hospital",
    lat: 20.2950,
    lon: 85.8370,
    speed_kmh: 30,
    speed_ms: 8.3,
    heading_deg: 350,
    occupancy: 18,
    capacity: 45,
    status: "ACTIVE",
    distance_to_next_stop_m: 720,
    current_stop: { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399 },
    next_stop: { id: 130, name: "Damana Square", lat: 20.3000, lon: 85.8360 },
    upcoming_stops: [
      { id: 130, name: "Damana Square", lat: 20.3000, lon: 85.8360 },
      { id: 118, name: "KIIT University Square", lat: 20.3536, lon: 85.8209 },
      { id: 131, name: "SUM Hospital Campus", lat: 20.3630, lon: 85.8207 }
    ],
    route_stops: [
      { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430 },
      { id: 102, name: "Master Canteen Square", lat: 20.2725, lon: 85.8408 },
      { id: 104, name: "AG Square", lat: 20.2820, lon: 85.8399 },
      { id: 130, name: "Damana Square", lat: 20.3000, lon: 85.8360 },
      { id: 118, name: "KIIT University", lat: 20.3536, lon: 85.8209 },
      { id: 131, name: "SUM Hospital", lat: 20.3630, lon: 85.8207 }
    ],
    route_coordinates: [
      [85.8430, 20.2707], [85.8408, 20.2725], [85.8399, 20.2820],
      [85.8360, 20.3000], [85.8209, 20.3536], [85.8207, 20.3630]
    ]
  },
  {
    identifier: "BUS-R32-01",
    vehicle_type: "ELECTRIC_AC",
    route_id: 32,
    route_name: "Route 32: Baramunda ISBT ⇄ Lingaraj Temple",
    lat: 20.2520,
    lon: 85.8350,
    speed_kmh: 27,
    speed_ms: 7.5,
    heading_deg: 180,
    occupancy: 42,
    capacity: 45,
    status: "ACTIVE",
    distance_to_next_stop_m: 400,
    current_stop: { id: 132, name: "Capital Hospital Unit 6", lat: 20.2700, lon: 85.8415 },
    next_stop: { id: 133, name: "Lingaraj Temple Old Town", lat: 20.2385, lon: 85.8335 },
    upcoming_stops: [
      { id: 133, name: "Lingaraj Temple Old Town", lat: 20.2385, lon: 85.8335 }
    ],
    route_stops: [
      { id: 113, name: "Baramunda ISBT", lat: 20.2665, lon: 85.7979 },
      { id: 114, name: "Sishu Bhawan Square", lat: 20.2736, lon: 85.8310 },
      { id: 103, name: "Rajmahal Square", lat: 20.2764, lon: 85.8405 },
      { id: 132, name: "Capital Hospital", lat: 20.2700, lon: 85.8415 },
      { id: 133, name: "Lingaraj Temple", lat: 20.2385, lon: 85.8335 }
    ],
    route_coordinates: [
      [85.7979, 20.2665], [85.8310, 20.2736], [85.8405, 20.2764],
      [85.8415, 20.2700], [85.8335, 20.2385]
    ]
  },
  {
    identifier: "BUS-R50-01",
    vehicle_type: "INTERCITY_EXPRESS",
    route_id: 50,
    route_name: "Route 50: Bhubaneswar ⇄ Puri Sea Beach",
    lat: 20.2100,
    lon: 85.8280,
    speed_kmh: 52,
    speed_ms: 14.4,
    heading_deg: 175,
    occupancy: 48,
    capacity: 55,
    status: "ACTIVE",
    distance_to_next_stop_m: 1200,
    current_stop: { id: 111, name: "Biju Patnaik Airport", lat: 20.2544, lon: 85.8175 },
    next_stop: { id: 137, name: "Pipili Toll Square", lat: 20.1170, lon: 85.8310 },
    upcoming_stops: [
      { id: 137, name: "Pipili Toll Square", lat: 20.1170, lon: 85.8310 },
      { id: 138, name: "Puri Bus Stand (Jagannath Temple)", lat: 19.8134, lon: 85.8312 }
    ],
    route_stops: [
      { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430 },
      { id: 111, name: "Biju Patnaik Airport", lat: 20.2544, lon: 85.8175 },
      { id: 137, name: "Pipili", lat: 20.1170, lon: 85.8310 },
      { id: 138, name: "Puri Bus Stand", lat: 19.8134, lon: 85.8312 }
    ],
    route_coordinates: [
      [85.8430, 20.2707], [85.8175, 20.2544], [85.8310, 20.1170], [85.8312, 19.8134]
    ]
  },
  {
    identifier: "BUS-R70-02",
    vehicle_type: "TOURIST_EXPRESS",
    route_id: 70,
    route_name: "Route 70: Heritage Circuit ⇄ Konark Sun Temple",
    lat: 20.1800,
    lon: 85.8700,
    speed_kmh: 48,
    speed_ms: 13.3,
    heading_deg: 135,
    occupancy: 31,
    capacity: 45,
    status: "ACTIVE",
    distance_to_next_stop_m: 1500,
    current_stop: { id: 125, name: "Kalpana Square", lat: 20.2500, lon: 85.8040 },
    next_stop: { id: 137, name: "Pipili Toll Square", lat: 20.1170, lon: 85.8310 },
    upcoming_stops: [
      { id: 137, name: "Pipili Toll Square", lat: 20.1170, lon: 85.8310 },
      { id: 139, name: "Konark Sun Temple Square", lat: 19.8876, lon: 86.0945 }
    ],
    route_stops: [
      { id: 101, name: "Bhubaneswar Railway Station", lat: 20.2707, lon: 85.8430 },
      { id: 125, name: "Kalpana Square", lat: 20.2500, lon: 85.8040 },
      { id: 137, name: "Pipili", lat: 20.1170, lon: 85.8310 },
      { id: 139, name: "Konark Sun Temple", lat: 19.8876, lon: 86.0945 }
    ],
    route_coordinates: [
      [85.8430, 20.2707], [85.8040, 20.2500], [85.8310, 20.1170], [86.0945, 19.8876]
    ]
  }
];

// Prominent City & Regional Landmarks across Greater Bhubaneswar / Cuttack / Puri / Konark / Khordha
export const BHUBANESWAR_LANDMARKS: LandmarkPOI[] = [
  // ── Central Bhubaneswar & City POIs ──
  { id: 'poi-airport', name: 'Biju Patnaik International Airport (BBI)', lat: 20.2544, lon: 85.8175, category: 'AIRPORT', description: 'Primary airport serving Odisha with Mo Bus Airport Express links' },
  { id: 'poi-railway', name: 'Bhubaneswar Central Railway Station', lat: 20.2707, lon: 85.8430, category: 'STATION', description: 'Main railway junction and Master Canteen transport interchange' },
  { id: 'poi-baramunda', name: 'Baramunda ISBT (Babasaheb Bhimrao Ambedkar Bus Terminal)', lat: 20.2665, lon: 85.7979, category: 'TERMINAL', description: 'Odisha largest inter-state bus terminal and multi-modal transit hub' },
  { id: 'poi-lingaraj', name: 'Lingaraj Temple & Bindusagar Lake', lat: 20.2385, lon: 85.8335, category: 'TEMPLE', description: '11th-century historic temple complex in Ekamra Kshetra Old Town' },
  { id: 'poi-aiims', name: 'AIIMS Bhubaneswar (All India Institute of Medical Sciences)', lat: 20.2395, lon: 85.7743, category: 'HOSPITAL', description: 'Apex healthcare institute and super-specialty hospital' },
  { id: 'poi-kalinga-stadium', name: 'Kalinga Stadium Sports Complex', lat: 20.3015, lon: 85.8235, category: 'STADIUM', description: 'World-class international sports hub (Hockey, Athletics, Football)' },
  { id: 'poi-nandankanan', name: 'Nandankanan Zoological Park & Botanical Garden', lat: 20.3950, lon: 85.8240, category: 'PARK', description: 'World-renowned white tiger zoo and conservation sanctuary' },
  { id: 'poi-kiit', name: 'KIIT University & KIMS Hospital Campus', lat: 20.3536, lon: 85.8209, category: 'UNIVERSITY', description: 'Global education campus and medical research hospital' },
  { id: 'poi-infocity', name: 'Infocity IT & Software Tech Zone', lat: 20.3222, lon: 85.8170, category: 'UNIVERSITY', description: 'Major IT tech corridor hosting Infosys, TCS, Wipro, and start-up towers' },
  { id: 'poi-vani-vihar', name: 'Utkal University (Vani Vihar)', lat: 20.2897, lon: 85.8398, category: 'UNIVERSITY', description: 'Odisha premier state university and educational landmark' },
  { id: 'poi-khandagiri', name: 'Khandagiri & Udayagiri Historic Caves', lat: 20.2550, lon: 85.7875, category: 'TEMPLE', description: 'Ancient 2nd-century BCE rock-cut archaeological caves' },
  { id: 'poi-esplanade', name: 'Esplanade One Mall Rasulgarh', lat: 20.2955, lon: 85.8620, category: 'MALL', description: 'Odisha largest premier shopping, dining, and multiplex complex' },
  { id: 'poi-sum-hospital', name: 'IMS & SUM Super-Specialty Hospital', lat: 20.3630, lon: 85.8207, category: 'HOSPITAL', description: 'Major medical center and hospital complex' },
  { id: 'poi-capital-hospital', name: 'Capital Hospital Unit 6', lat: 20.2700, lon: 85.8415, category: 'HOSPITAL', description: 'Principal government hospital in central Bhubaneswar' },
  { id: 'poi-ram-mandir', name: 'Ram Mandir Janpath', lat: 20.2880, lon: 85.8400, category: 'TEMPLE', description: 'Prominent city temple on Janpath commercial boulevard' },
  { id: 'poi-jaydev-vihar', name: 'Jaydev Vihar Transit Junction', lat: 20.2982, lon: 85.8256, category: 'SQUARE', description: 'Major city intersection connecting Nayapalli, Fortune Tower, & Nandankanan Road' },
  { id: 'poi-patia-square', name: 'Patia Square', lat: 20.3120, lon: 85.8162, category: 'SQUARE', description: 'Key transit node connecting Infocity, KIIT, and Chandaka Road' },

  // ── 1. 🏛️ Cuttack Millennium City Corridor (Routes 10 & 11) ──
  { id: 'poi-cuttack-badambadi', name: 'Cuttack Badambadi Bus Stand', lat: 20.4625, lon: 85.8830, category: 'TERMINAL', description: 'Central bus junction of Cuttack (Route 10 & 11 Terminus)' },
  { id: 'poi-scb-medical', name: 'SCB Medical College & Hospital Cuttack', lat: 20.4770, lon: 85.8920, category: 'HOSPITAL', description: 'Major apex government medical college and multi-specialty hospital' },
  { id: 'poi-high-court', name: 'Orissa High Court Cuttack', lat: 20.4850, lon: 85.8650, category: 'SQUARE', description: 'Apex judicial landmark of Odisha in historic Millennium City' },
  { id: 'poi-trisulia', name: 'Trisulia Square (Netaji Setu)', lat: 20.4150, lon: 85.8420, category: 'SQUARE', description: 'Major Kathajodi bridge entrance connecting Bhubaneswar and Cuttack' },
  { id: 'poi-cda-sec9', name: 'CDA Sector 9 Cuttack', lat: 20.4680, lon: 85.8450, category: 'SQUARE', description: 'High Court & Netaji Subhash Chandra Bose museum corridor' },

  // ── 2. 🛕 Puri Coastal Corridor (Route 50 & Express) ──
  { id: 'poi-dhauli', name: 'Dhauli Shanti Stupa (Peace Pagoda)', lat: 20.1920, lon: 85.8390, category: 'TEMPLE', description: 'Historic Buddhist Peace Pagoda and Ashokan Rock Edicts' },
  { id: 'poi-pipili', name: 'Pipili Toll Square', lat: 20.1170, lon: 85.8310, category: 'SQUARE', description: 'World-famous Applique craft village & Puri-Konark highway junction' },
  { id: 'poi-sakhigopal', name: 'Sakhigopal Temple Square', lat: 19.9520, lon: 85.8240, category: 'TEMPLE', description: 'Historic Radha-Krishna shrine and pilgrimage stop on Puri highway' },
  { id: 'poi-puri-bus-stand', name: 'Puri Bus Stand (Jagannath Temple)', lat: 19.8134, lon: 85.8312, category: 'TERMINAL', description: 'Grand Road terminal serving millions of Jagannath Dham pilgrims' },
  { id: 'poi-swargadwar', name: 'Puri Swargadwar Sea Beach', lat: 19.7980, lon: 85.8200, category: 'PARK', description: 'Iconic coastal beach promenade and spiritual sanctum on the Bay of Bengal' },

  // ── 3. ☀️ Konark Marine Drive Corridor (Route 70) ──
  { id: 'poi-konark-temple', name: 'Konark Sun Temple Square', lat: 19.8876, lon: 86.0945, category: 'TEMPLE', description: '13th-century UNESCO World Heritage Black Pagoda architectural marvel' },
  { id: 'poi-chandrabhaga', name: 'Chandrabhaga Sea Beach Konark', lat: 19.8780, lon: 86.1120, category: 'PARK', description: 'Blue Flag certified pristine marine drive coastal beach terminal' },

  // ── 4. 🎓 Khordha, IIT & Educational Corridor (Route 20) ──
  { id: 'poi-iit-bbs', name: 'IIT Bhubaneswar (Arugul Campus)', lat: 20.1480, lon: 85.6710, category: 'UNIVERSITY', description: 'Premier Institute of National Importance engineering & research campus' },
  { id: 'poi-niser', name: 'NISER Campus Jatni', lat: 20.1600, lon: 85.6880, category: 'UNIVERSITY', description: 'National Institute of Science Education and Research (DAE campus)' },
  { id: 'poi-jatni-gate', name: 'Jatni Railway Gate', lat: 20.1660, lon: 85.7144, category: 'STATION', description: 'Key Khurda Road railway junction & educational corridor link' },
  { id: 'poi-khordha-bus-stand', name: 'Khordha Bus Stand', lat: 20.1820, lon: 85.6210, category: 'TERMINAL', description: 'Major district transit hub connecting NH-16 and south Odisha' },
  { id: 'poi-khordha-collectorate', name: 'Khordha District Collectorate', lat: 20.1890, lon: 85.6180, category: 'TERMINAL', description: 'District Administrative headquarters and judicial governance center' },
];

export const MAP_STYLES = {
  VOYAGER: {
    id: 'VOYAGER',
    name: 'Google Streets (Detailed)',
    icon: '🗺️',
    description: 'Full-color Google Maps-style streets, places, POIs, parks, and building blocks',
    url: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
  },
  DARK_MATTER: {
    id: 'DARK_MATTER',
    name: 'Dark Mode (Night)',
    icon: '🌑',
    description: 'Sleek dark theme for night-time navigation and command centers',
    url: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  },
  POSITRON: {
    id: 'POSITRON',
    name: 'Clean Light',
    icon: '🏙️',
    description: 'Minimal high-contrast light map with crisp typography',
    url: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  },
};

// ── Normalized Place Interface for Multi-Modal Search ──
export interface NormalizedPlace {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type: 'bus_stop' | 'station' | 'landmark' | 'airport' | 'university' | 'hospital' | 'shopping' | 'residential' | 'transit_hub' | 'road_location';
  locality: string;
  categoryInfo: PlaceCategoryInfo;
}

export function getAllPlaces(): NormalizedPlace[] {
  const list: NormalizedPlace[] = [];
  const seenNames = new Set<string>();

  // 1. All Transit Stops
  for (const s of DEFAULT_BHUBANESWAR_STOPS) {
    const cat = categorizePlace(s.name);
    let type: NormalizedPlace['type'] = 'bus_stop';
    if (cat.type === 'AIRPORT') type = 'airport';
    else if (cat.type === 'STATION') type = 'station';
    else if (cat.type === 'HOSPITAL') type = 'hospital';
    else if (cat.type === 'UNIVERSITY') type = 'university';
    else if (cat.type === 'TERMINAL') type = 'transit_hub';
    else if (cat.type === 'TEMPLE') type = 'landmark';

    let locality = 'Bhubaneswar';
    const n = s.name.toLowerCase();
    if (n.includes('cuttack') || n.includes('scb') || n.includes('trisulia') || n.includes('cda')) locality = 'Cuttack';
    else if (n.includes('puri') || n.includes('swargadwar') || n.includes('sakhigopal')) locality = 'Puri Coastal';
    else if (n.includes('konark') || n.includes('chandrabhaga')) locality = 'Konark Marine Drive';
    else if (n.includes('khordha') || n.includes('jatni') || n.includes('niser') || n.includes('iit')) locality = 'Khordha / Educational';
    else if (n.includes('patia') || n.includes('infocity') || n.includes('kiit')) locality = 'Patia / IT Zone';
    else if (n.includes('old town') || n.includes('lingaraj') || n.includes('dhauli')) locality = 'Old Town / Heritage';
    else if (n.includes('baramunda') || n.includes('khandagiri')) locality = 'Baramunda / West';
    else if (n.includes('rasulgarh') || n.includes('mancheswar') || n.includes('saheed nagar')) locality = 'East / Rasulgarh';

    list.push({
      id: `stop-${s.id}`,
      name: s.name,
      lat: s.lat,
      lon: s.lon,
      type,
      locality,
      categoryInfo: cat,
    });
    seenNames.add(s.name.toLowerCase());
  }

  // 2. All Prominent Landmarks & POIs
  for (const l of BHUBANESWAR_LANDMARKS) {
    if (seenNames.has(l.name.toLowerCase())) continue;
    const cat = categorizePlace(l.name);
    let type: NormalizedPlace['type'] = 'landmark';
    if (l.category === 'AIRPORT') type = 'airport';
    else if (l.category === 'STATION') type = 'station';
    else if (l.category === 'HOSPITAL') type = 'hospital';
    else if (l.category === 'UNIVERSITY') type = 'university';
    else if (l.category === 'MALL') type = 'shopping';
    else if (l.category === 'TERMINAL') type = 'transit_hub';

    let locality = 'Bhubaneswar';
    const n = l.name.toLowerCase();
    if (n.includes('cuttack')) locality = 'Cuttack Millennium City';
    else if (n.includes('puri')) locality = 'Puri Coastal';
    else if (n.includes('konark')) locality = 'Konark Marine Drive';
    else if (n.includes('khordha') || n.includes('jatni') || n.includes('iit') || n.includes('niser')) locality = 'Khordha / Educational';
    else if (n.includes('patia') || n.includes('infocity') || n.includes('kiit')) locality = 'Patia / IT Zone';

    list.push({
      id: `poi-${l.id}`,
      name: l.name,
      lat: l.lat,
      lon: l.lon,
      type,
      locality,
      categoryInfo: cat,
    });
    seenNames.add(l.name.toLowerCase());
  }

  return list;
}

export function searchPlaces(query: string): NormalizedPlace[] {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();
  const qWords = q.split(/\s+/).filter(Boolean);
  const all = getAllPlaces();

  return all
    .filter((p) => {
      const pName = p.name.toLowerCase();
      const pLoc = (p.locality || '').toLowerCase();
      const pType = p.type.toLowerCase();
      const pCat = (p.categoryInfo?.label || '').toLowerCase();
      return qWords.every((w) => pName.includes(w) || pLoc.includes(w) || pType.includes(w) || pCat.includes(w));
    })
    .slice(0, 10);
}

