// src/components/user/FilterBar.jsx
import React from "react";

const FILTERS = [
  { key: "all",        label: "All Beds",        icon: "⊞" },
  { key: "general",    label: "General Beds",     icon: "🛏" },
  { key: "icu",        label: "ICU Beds",         icon: "🏥" },
  { key: "oxygen",     label: "Oxygen Beds",      icon: "💨" },
  { key: "ventilator", label: "Ventilator Beds",  icon: "⚙" },
];

/**
 * Pill-button filter bar for bed type selection.
 * @param {string}   activeFilter    - current active key
 * @param {function} onFilterChange  - callback(key: string)
 */
export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        alignItems: "center",
        marginBottom: 24,
      }}
    >
      <span
        className="label-caps"
        style={{ marginRight: 4, alignSelf: "center" }}
      >
        Filter:
      </span>

      {FILTERS.map(({ key, label, icon }) => {
        const active = activeFilter === key;
        return (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 16px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid",
              fontFamily: "var(--font-body)",
              transition: "all 0.15s",
              borderColor:  active ? "var(--teal)" : "var(--border)",
              background:   active ? "var(--teal-subtle)" : "transparent",
              color:        active ? "var(--teal)" : "var(--text-secondary)",
            }}
          >
            <span style={{ fontSize: 12 }}>{icon}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
