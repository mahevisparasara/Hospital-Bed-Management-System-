// src/components/common/OccupancyBar.jsx
import React from "react";
import { occupancyPct, barColourClass } from "../../data/hospitals";

/**
 * Labelled progress bar showing bed occupancy.
 * @param {string} label
 * @param {number} occupied
 * @param {number} total
 */
export default function OccupancyBar({ label, occupied, total }) {
  const pct    = occupancyPct(occupied, total);
  const colour = barColourClass(pct);

  return (
    <div className="progress-wrap">
      <div className="progress-label">
        <span>{label}</span>
        <span style={{ color: "var(--text-muted)" }}>{occupied} / {total}</span>
      </div>
      <div className="progress-track">
        <div className={`progress-fill ${colour}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
