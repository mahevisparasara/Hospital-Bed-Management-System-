// src/components/user/HospitalCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";

const BED_ITEMS = [
  { key: "availableBeds",   label: "Available", colour: "var(--teal)"          },
  { key: "icuBeds",         label: "ICU",        colour: "var(--cyan)"          },
  { key: "oxygenBeds",      label: "Oxygen",     colour: "var(--status-green)"  },
  { key: "ventilatorBeds",  label: "Ventilator", colour: "var(--status-yellow)" },
];

/**
 * Hospital summary card displayed in the grid.
 * @param {object} hospital - hospital data object
 * @param {number} index    - position in list (used for stagger animation delay)
 */
export default function HospitalCard({ hospital, index = 0 }) {
  const navigate   = useNavigate();
  const delayClass = index < 5 ? ` delay-${index + 1}` : "";

  const {
    id, name, city, type, status, lastUpdated,
  } = hospital;

  const goDetail = () => navigate(`/hospital/${id}`);

  return (
    <div
      className={`animate-fadeup${delayClass}`}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        padding: 24,
        cursor: "pointer",
        transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
        display: "flex",
        flexDirection: "column",
        gap: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,180,0.35)";
        e.currentTarget.style.boxShadow   = "0 0 24px rgba(0,212,180,0.1)";
        e.currentTarget.style.transform   = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow   = "none";
        e.currentTarget.style.transform   = "translateY(0)";
      }}
      onClick={goDetail}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: 16, fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: 4,
          }}>
            {name}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
              <path d="M5.5 0C3.01 0 1 2.01 1 4.5c0 3.37 4.5 8.5 4.5 8.5s4.5-5.13 4.5-8.5C10 2.01 7.99 0 5.5 0Zm0 6.1A1.6 1.6 0 1 1 5.5 2.9a1.6 1.6 0 0 1 0 3.2Z" fill="currentColor"/>
            </svg>
            {city}
            {type && (
              <span style={{
                fontSize: 11, fontWeight: 600,
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 4, padding: "1px 7px",
              }}>
                {type}
              </span>
            )}
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Bed counts grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 8,
        marginBottom: 14,
      }}>
        {BED_ITEMS.map(({ key, label, colour }) => (
          <div
            key={key}
            style={{
              background: "var(--bg-elevated)",
              borderRadius: "var(--r-sm)",
              padding: "10px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: 22, fontWeight: 800,
              color: colour,
              lineHeight: 1,
            }}>
              {hospital[key]}
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.04em" }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Last updated */}
      <div style={{
        fontSize: 11, color: "var(--text-muted)",
        display: "flex", alignItems: "center", gap: 5,
        marginBottom: 16,
      }}>
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M6 3.5v2.75l1.75 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        Updated {lastUpdated}
      </div>

      {/* Actions */}
      <div
        style={{
          display: "flex", gap: 8,
          paddingTop: 14,
          borderTop: "1px solid var(--border)",
          marginTop: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="btn btn-secondary btn-sm"
          style={{ flex: 1 }}
          onClick={goDetail}
        >
          View Details
        </button>
        <button className="btn btn-danger btn-sm" style={{ flex: 1 }}>
          Emergency
        </button>
      </div>
    </div>
  );
}
