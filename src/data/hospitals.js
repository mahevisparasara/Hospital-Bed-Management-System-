// src/data/hospitals.js
// ─────────────────────────────────────────────────────────────────────────────
// Static mock data simulating what a REST API would return.
//
// BACKEND INTEGRATION:
//   Replace HOSPITALS array with: GET /api/hospitals
//   Replace filterByCity / filterByBedType with server-side query params:
//     GET /api/hospitals?city=Ahmedabad&bedType=icu
// ─────────────────────────────────────────────────────────────────────────────

export const HOSPITALS = [
  {
    id: 1,
    name: "City Care Hospital",
    city: "Ahmedabad",
    address: "Navrangpura, Ahmedabad 380009",
    phone: "+91 79 2234 5678",
    email: "admin@citycare.in",
    website: "www.citycare.in",
    type: "Multi-Specialty",
    totalBeds: 250,
    availableBeds: 87,
    icuBeds: 12,
    oxygenBeds: 5,
    ventilatorBeds: 9,
    status: "yellow",        // "green" | "yellow" | "red"
    lastUpdated: "5 min ago",
    coordinates: { lat: 23.0225, lng: 72.5714 },
  },
  {
    id: 2,
    name: "Apollo Hospitals",
    city: "Ahmedabad",
    address: "Plot 1A, Bhat GIDC, Ahmedabad 382428",
    phone: "+91 79 6605 1066",
    email: "info@apollo-ahm.in",
    website: "www.apollohospitals.com",
    type: "Super Specialty",
    totalBeds: 400,
    availableBeds: 132,
    icuBeds: 28,
    oxygenBeds: 22,
    ventilatorBeds: 14,
    status: "green",
    lastUpdated: "12 min ago",
    coordinates: { lat: 23.0732, lng: 72.5267 },
  },
  {
    id: 3,
    name: "Surat Civil Hospital",
    city: "Surat",
    address: "Station Road, Surat 395001",
    phone: "+91 261 2244 891",
    email: "civil@surat.gov.in",
    website: "www.suratcivil.gov.in",
    type: "Government",
    totalBeds: 500,
    availableBeds: 0,
    icuBeds: 0,
    oxygenBeds: 2,
    ventilatorBeds: 0,
    status: "red",
    lastUpdated: "1 hr ago",
    coordinates: { lat: 21.1702, lng: 72.8311 },
  },
  {
    id: 4,
    name: "Sterling Hospital",
    city: "Rajkot",
    address: "Malabar Road, Rajkot 360001",
    phone: "+91 281 2468 012",
    email: "sterling@rajkot.in",
    website: "www.sterlinghospitals.com",
    type: "Multi-Specialty",
    totalBeds: 300,
    availableBeds: 45,
    icuBeds: 8,
    oxygenBeds: 12,
    ventilatorBeds: 6,
    status: "yellow",
    lastUpdated: "8 min ago",
    coordinates: { lat: 22.3039, lng: 70.8022 },
  },
  {
    id: 5,
    name: "Kiran Multi Super Specialty Hospital",
    city: "Surat",
    address: "Katargam, Surat 395004",
    phone: "+91 261 3089 000",
    email: "contact@kiran.in",
    website: "www.kiranhospital.in",
    type: "Super Specialty",
    totalBeds: 180,
    availableBeds: 67,
    icuBeds: 14,
    oxygenBeds: 18,
    ventilatorBeds: 7,
    status: "green",
    lastUpdated: "3 min ago",
    coordinates: { lat: 21.2137, lng: 72.8386 },
  },
  {
    id: 6,
    name: "Vadodara Medical Centre",
    city: "Vadodara",
    address: "Alkapuri, Vadodara 390005",
    phone: "+91 265 2362 460",
    email: "vmc@baroda.in",
    website: "www.vadodaramc.in",
    type: "Multi-Specialty",
    totalBeds: 220,
    availableBeds: 0,
    icuBeds: 0,
    oxygenBeds: 0,
    ventilatorBeds: 0,
    status: "red",
    lastUpdated: "25 min ago",
    coordinates: { lat: 22.3072, lng: 73.1812 },
  },
  {
    id: 7,
    name: "CIMS Hospital",
    city: "Ahmedabad",
    address: "Science City Road, Ahmedabad 380060",
    phone: "+91 79 3010 1010",
    email: "info@cims.in",
    website: "www.cimshospital.com",
    type: "Super Specialty",
    totalBeds: 350,
    availableBeds: 41,
    icuBeds: 9,
    oxygenBeds: 7,
    ventilatorBeds: 4,
    status: "yellow",
    lastUpdated: "18 min ago",
    coordinates: { lat: 23.0469, lng: 72.5094 },
  },
  {
    id: 8,
    name: "Rajkot Civil Hospital",
    city: "Rajkot",
    address: "Pandya Plot, Rajkot 360001",
    phone: "+91 281 2222 102",
    email: "civil@rajkot.gov.in",
    website: "www.rajkotcivil.gov.in",
    type: "Government",
    totalBeds: 600,
    availableBeds: 148,
    icuBeds: 32,
    oxygenBeds: 40,
    ventilatorBeds: 12,
    status: "green",
    lastUpdated: "7 min ago",
    coordinates: { lat: 22.2965, lng: 70.7953 },
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

export const BED_TYPE_KEYS = {
  all:        null,
  general:    "availableBeds",
  icu:        "icuBeds",
  oxygen:     "oxygenBeds",
  ventilator: "ventilatorBeds",
};

export const STATUS_LABELS = {
  green:  "Available",
  yellow: "Limited",
  red:    "Full",
};

/**
 * Filter hospitals by city / name search query.
 * @param {Array}  list  - hospital array
 * @param {string} query - search string
 */
export function filterByCity(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (h) =>
      h.city.toLowerCase().includes(q) ||
      h.name.toLowerCase().includes(q)
  );
}

/**
 * Filter hospitals to only those with availability in a given bed type.
 * @param {Array}  list    - hospital array
 * @param {string} bedType - one of BED_TYPE_KEYS keys
 */
export function filterByBedType(list, bedType) {
  const key = BED_TYPE_KEYS[bedType];
  if (!key) return list;
  return list.filter((h) => h[key] > 0);
}

/**
 * Derive a status from a raw available count.
 * @param {number} available
 * @returns {"green"|"yellow"|"red"}
 */
export function deriveStatus(available) {
  if (available > 20) return "green";
  if (available > 0)  return "yellow";
  return "red";
}

/**
 * Compute occupancy percentage (0–100).
 */
export function occupancyPct(occupied, total) {
  if (!total) return 0;
  return Math.min(100, Math.round((occupied / total) * 100));
}

/**
 * Choose a progress-bar colour class based on occupancy %.
 */
export function barColourClass(pct) {
  if (pct >= 90) return "red";
  if (pct >= 60) return "yellow";
  return "teal";
}
