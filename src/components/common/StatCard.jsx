// src/components/common/StatCard.jsx
import React from "react";

const COLOUR_MAP = {
  teal:   "var(--teal)",
  green:  "var(--status-green)",
  yellow: "var(--status-yellow)",
  red:    "var(--status-red)",
  cyan:   "var(--cyan)",
  muted:  "var(--text-secondary)",
};

/**
 * Dashboard metric card with big number + label.
 * @param {string|number} value
 * @param {string}        label
 * @param {"teal"|"green"|"yellow"|"red"|"cyan"|"muted"} colour
 * @param {string}        icon  - optional emoji/icon
 * @param {number}        delay - animation delay class index (1–5)
 */
export default function StatCard({ value, label, colour = "teal", icon, delay = 0 }) {
  const delayClass = delay > 0 ? ` delay-${delay}` : "";
  return (
    <div className={`stat-card animate-fadeup${delayClass}`}>
      {icon && (
        <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
      )}
      <div
        className="stat-card__value"
        style={{ color: COLOUR_MAP[colour] ?? COLOUR_MAP.teal }}
      >
        {value}
      </div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}
