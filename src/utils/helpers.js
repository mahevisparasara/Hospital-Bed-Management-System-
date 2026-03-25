// src/utils/helpers.js

/**
 * Returns the CSS class name for a bed status string.
 * green  → "Available"
 * yellow → "Limited"
 * red    → "Full"
 */
export const statusLabel = (status) => {
  const map = { green: "Available", yellow: "Limited", red: "Full" };
  return map[status] ?? "Unknown";
};

/**
 * Derives a status string from available bed count.
 * > 20   → green
 * 1–20   → yellow
 * 0      → red
 */
export const deriveStatus = (available) => {
  if (available > 20) return "green";
  if (available > 0)  return "yellow";
  return "red";
};

/**
 * Clamps a percentage value to [0, 100] and rounds it.
 */
export const occupancyPct = (occupied, total) => {
  if (!total) return 0;
  return Math.min(100, Math.round((occupied / total) * 100));
};

/**
 * Returns the appropriate bar colour class based on occupancy %.
 */
export const barColour = (pct) => {
  if (pct >= 90) return "red";
  if (pct >= 60) return "yellow";
  return "green";
};
