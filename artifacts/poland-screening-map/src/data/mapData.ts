export type TransportMode = "car" | "bus" | "foot" | "bike";

export interface Clinic {
  id: string;
  name: string;
  town: string;
  voivodeship: string;
  lat: number;
  lng: number;
  screeningsPerYear: number;
  hasColposcopy: boolean;
  openWeekends: boolean;
}

export interface WorkerSettlement {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  workerCount: number;
  primaryCrop: string;
  clinicId: string;
  distanceKm: number;
  travelTimeMin: number;
  transportMode: TransportMode;
  accessBarrier: "low" | "medium" | "high";
}

export const clinics: Clinic[] = [
  {
    id: "c1",
    name: "Przychodnia Zdrowia Kobiet",
    town: "Rzeszów",
    voivodeship: "Podkarpackie",
    lat: 50.041,
    lng: 22.005,
    screeningsPerYear: 1840,
    hasColposcopy: true,
    openWeekends: false,
  },
  {
    id: "c2",
    name: "Centrum Onkologiczne",
    town: "Krosno",
    voivodeship: "Podkarpackie",
    lat: 49.689,
    lng: 21.769,
    screeningsPerYear: 940,
    hasColposcopy: true,
    openWeekends: false,
  },
  {
    id: "c3",
    name: "Poradnia Ginekologiczna",
    town: "Zamość",
    voivodeship: "Lubelskie",
    lat: 50.723,
    lng: 23.252,
    screeningsPerYear: 780,
    hasColposcopy: false,
    openWeekends: true,
  },
  {
    id: "c4",
    name: "Szpital Miejski — Ginekologia",
    town: "Lublin",
    voivodeship: "Lubelskie",
    lat: 51.249,
    lng: 22.568,
    screeningsPerYear: 2100,
    hasColposcopy: true,
    openWeekends: false,
  },
  {
    id: "c5",
    name: "Poradnia Zdrowia Kobiety",
    town: "Białystok",
    voivodeship: "Podlaskie",
    lat: 53.132,
    lng: 23.149,
    screeningsPerYear: 1560,
    hasColposcopy: true,
    openWeekends: true,
  },
  {
    id: "c6",
    name: "Centrum Diagnostyki",
    town: "Łomża",
    voivodeship: "Podlaskie",
    lat: 53.178,
    lng: 22.059,
    screeningsPerYear: 620,
    hasColposcopy: false,
    openWeekends: false,
  },
  {
    id: "c7",
    name: "Poradnia Ginekologiczna NFZ",
    town: "Nowy Sącz",
    voivodeship: "Małopolskie",
    lat: 49.625,
    lng: 20.693,
    screeningsPerYear: 870,
    hasColposcopy: true,
    openWeekends: false,
  },
  {
    id: "c8",
    name: "Szpital Powiatowy — Onkologia",
    town: "Gorlice",
    voivodeship: "Małopolskie",
    lat: 49.655,
    lng: 21.159,
    screeningsPerYear: 540,
    hasColposcopy: false,
    openWeekends: false,
  },
];

export const settlements: WorkerSettlement[] = [
  // Podkarpackie cluster
  {
    id: "w1",
    name: "Leżajsk okolice",
    region: "Podkarpackie",
    lat: 50.261,
    lng: 22.413,
    workerCount: 340,
    primaryCrop: "Warzywa",
    clinicId: "c1",
    distanceKm: 47,
    travelTimeMin: 65,
    transportMode: "bus",
    accessBarrier: "high",
  },
  {
    id: "w2",
    name: "Kolbuszowa okolice",
    region: "Podkarpackie",
    lat: 50.247,
    lng: 21.777,
    workerCount: 210,
    primaryCrop: "Zboże",
    clinicId: "c1",
    distanceKm: 34,
    travelTimeMin: 42,
    transportMode: "car",
    accessBarrier: "medium",
  },
  {
    id: "w3",
    name: "Sanok okolice",
    region: "Podkarpackie",
    lat: 49.559,
    lng: 22.204,
    workerCount: 185,
    primaryCrop: "Owoce",
    clinicId: "c2",
    distanceKm: 52,
    travelTimeMin: 78,
    transportMode: "bus",
    accessBarrier: "high",
  },
  {
    id: "w4",
    name: "Ustrzyki Dolne",
    region: "Podkarpackie",
    lat: 49.435,
    lng: 22.591,
    workerCount: 98,
    primaryCrop: "Owoce",
    clinicId: "c2",
    distanceKm: 71,
    travelTimeMin: 105,
    transportMode: "car",
    accessBarrier: "high",
  },
  {
    id: "w5",
    name: "Ropczyce okolice",
    region: "Podkarpackie",
    lat: 50.055,
    lng: 21.618,
    workerCount: 260,
    primaryCrop: "Warzywa",
    clinicId: "c1",
    distanceKm: 42,
    travelTimeMin: 55,
    transportMode: "bus",
    accessBarrier: "medium",
  },

  // Lubelskie cluster
  {
    id: "w6",
    name: "Hrubieszów okolice",
    region: "Lubelskie",
    lat: 50.803,
    lng: 23.895,
    workerCount: 420,
    primaryCrop: "Buraki cukrowe",
    clinicId: "c3",
    distanceKm: 62,
    travelTimeMin: 85,
    transportMode: "bus",
    accessBarrier: "high",
  },
  {
    id: "w7",
    name: "Tomaszów Lubelski",
    region: "Lubelskie",
    lat: 50.447,
    lng: 23.421,
    workerCount: 310,
    primaryCrop: "Warzywa",
    clinicId: "c3",
    distanceKm: 31,
    travelTimeMin: 38,
    transportMode: "car",
    accessBarrier: "low",
  },
  {
    id: "w8",
    name: "Chełm okolice",
    region: "Lubelskie",
    lat: 51.143,
    lng: 23.472,
    workerCount: 275,
    primaryCrop: "Zboże",
    clinicId: "c4",
    distanceKm: 68,
    travelTimeMin: 82,
    transportMode: "bus",
    accessBarrier: "high",
  },
  {
    id: "w9",
    name: "Kraśnik okolice",
    region: "Lubelskie",
    lat: 50.925,
    lng: 22.231,
    workerCount: 190,
    primaryCrop: "Owoce",
    clinicId: "c4",
    distanceKm: 45,
    travelTimeMin: 56,
    transportMode: "car",
    accessBarrier: "medium",
  },
  {
    id: "w10",
    name: "Biłgoraj okolice",
    region: "Lubelskie",
    lat: 50.536,
    lng: 22.722,
    workerCount: 148,
    primaryCrop: "Truskawki",
    clinicId: "c3",
    distanceKm: 57,
    travelTimeMin: 72,
    transportMode: "bus",
    accessBarrier: "high",
  },

  // Podlaskie cluster
  {
    id: "w11",
    name: "Hajnówka okolice",
    region: "Podlaskie",
    lat: 52.745,
    lng: 23.588,
    workerCount: 160,
    primaryCrop: "Zioła",
    clinicId: "c5",
    distanceKm: 60,
    travelTimeMin: 74,
    transportMode: "bus",
    accessBarrier: "high",
  },
  {
    id: "w12",
    name: "Wysokie Mazowieckie",
    region: "Podlaskie",
    lat: 52.92,
    lng: 22.514,
    workerCount: 230,
    primaryCrop: "Zboże",
    clinicId: "c6",
    distanceKm: 28,
    travelTimeMin: 34,
    transportMode: "car",
    accessBarrier: "low",
  },
  {
    id: "w13",
    name: "Augustów okolice",
    region: "Podlaskie",
    lat: 53.843,
    lng: 22.978,
    workerCount: 115,
    primaryCrop: "Warzywa",
    clinicId: "c5",
    distanceKm: 83,
    travelTimeMin: 98,
    transportMode: "car",
    accessBarrier: "high",
  },
  {
    id: "w14",
    name: "Grajewo okolice",
    region: "Podlaskie",
    lat: 53.647,
    lng: 22.459,
    workerCount: 180,
    primaryCrop: "Zboże",
    clinicId: "c6",
    distanceKm: 55,
    travelTimeMin: 68,
    transportMode: "bus",
    accessBarrier: "medium",
  },

  // Małopolskie cluster
  {
    id: "w15",
    name: "Muszyna okolice",
    region: "Małopolskie",
    lat: 49.349,
    lng: 20.884,
    workerCount: 95,
    primaryCrop: "Owoce",
    clinicId: "c7",
    distanceKm: 30,
    travelTimeMin: 42,
    transportMode: "car",
    accessBarrier: "medium",
  },
  {
    id: "w16",
    name: "Limanowa okolice",
    region: "Małopolskie",
    lat: 49.701,
    lng: 20.428,
    workerCount: 145,
    primaryCrop: "Truskawki",
    clinicId: "c7",
    distanceKm: 38,
    travelTimeMin: 50,
    transportMode: "bus",
    accessBarrier: "medium",
  },
  {
    id: "w17",
    name: "Biecz okolice",
    region: "Małopolskie",
    lat: 49.732,
    lng: 21.258,
    workerCount: 120,
    primaryCrop: "Warzywa",
    clinicId: "c8",
    distanceKm: 12,
    travelTimeMin: 18,
    transportMode: "bike",
    accessBarrier: "low",
  },
  {
    id: "w18",
    name: "Łącko okolice",
    region: "Małopolskie",
    lat: 49.532,
    lng: 20.537,
    workerCount: 78,
    primaryCrop: "Śliwki",
    clinicId: "c7",
    distanceKm: 24,
    travelTimeMin: 35,
    transportMode: "car",
    accessBarrier: "low",
  },
];

export function getDistanceColor(km: number): string {
  if (km <= 20) return "#22c55e";
  if (km <= 40) return "#f59e0b";
  if (km <= 60) return "#f97316";
  return "#ef4444";
}

export function getBarrierColor(barrier: "low" | "medium" | "high"): string {
  if (barrier === "low") return "#22c55e";
  if (barrier === "medium") return "#f59e0b";
  return "#ef4444";
}

export const ALL_VOIVODESHIPS = [
  "Dolnośląskie",
  "Kujawsko-Pomorskie",
  "Lubelskie",
  "Lubuskie",
  "Łódzkie",
  "Małopolskie",
  "Mazowieckie",
  "Opolskie",
  "Podkarpackie",
  "Podlaskie",
  "Pomorskie",
  "Śląskie",
  "Świętokrzyskie",
  "Warmińsko-Mazurskie",
  "Wielkopolskie",
  "Zachodniopomorskie",
];

export const totalWorkers = settlements.reduce((s, w) => s + w.workerCount, 0);
export const avgDistance = Math.round(
  settlements.reduce((s, w) => s + w.distanceKm * w.workerCount, 0) / totalWorkers
);
export const highBarrierWorkers = settlements
  .filter((w) => w.accessBarrier === "high")
  .reduce((s, w) => s + w.workerCount, 0);
