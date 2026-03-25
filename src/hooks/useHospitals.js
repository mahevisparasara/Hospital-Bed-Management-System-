// src/hooks/useHospitals.js
// ─────────────────────────────────────────────────────────────────────────────
// Manages hospital list state: search query, bed-type filter, derived stats.
//
// BACKEND INTEGRATION:
//   Replace useState(HOSPITALS) initialiser with a useEffect that fetches:
//     GET /api/hospitals?city=...&bedType=...
//   Use React Query or SWR for caching + refetch intervals.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useMemo } from "react";
import { HOSPITALS, filterByCity, filterByBedType } from "../data/hospitals";

export function useHospitals() {
  // TODO: replace with API call + loading/error state
  const [hospitals]    = useState(HOSPITALS);
  const [query,   setQuery]  = useState("");
  const [filter, setFilter]  = useState("all"); // "all"|"general"|"icu"|"oxygen"|"ventilator"

  const filtered = useMemo(() => {
    let list = filterByCity(hospitals, query);
    list = filterByBedType(list, filter);
    return list;
  }, [hospitals, query, filter]);

  const summary = useMemo(() => ({
    totalHospitals: hospitals.length,
    totalAvailable: hospitals.reduce((s, h) => s + h.availableBeds, 0),
    totalICU:       hospitals.reduce((s, h) => s + h.icuBeds, 0),
    totalFull:      hospitals.filter((h) => h.status === "red").length,
  }), [hospitals]);

  return {
    hospitals,
    filtered,
    summary,
    query,  setQuery,
    filter, setFilter,
  };
}
