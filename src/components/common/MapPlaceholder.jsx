// src/components/common/MapPlaceholder.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Static map UI placeholder.
//
// BACKEND INTEGRATION:
//   Replace this component with a real map library such as:
//   - Leaflet (react-leaflet): npm install react-leaflet leaflet
//   - Google Maps: @react-google-maps/api
//   Pass hospital coordinates from props to plot markers.
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";

const PINS = [
  { x: "28%", y: "45%", colour: "var(--status-green)",  label: "Apollo" },
  { x: "50%", y: "35%", colour: "var(--status-yellow)", label: "Sterling" },
  { x: "70%", y: "55%", colour: "var(--status-red)",    label: "Civil" },
  { x: "40%", y: "65%", colour: "var(--teal)",          label: "CIMS" },
];

export default function MapPlaceholder() {
  return (
    <div className="map-placeholder">
      <div className="map-grid" />
      <div className="map-label-tag">📍 Hospital Locations (Map Placeholder)</div>

      {/* Floating pins */}
      {PINS.map((pin) => (
        <div
          key={pin.label}
          style={{
            position: "absolute",
            left: pin.x,
            top: pin.y,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            zIndex: 2,
          }}
        >
          <div
            className="map-pin"
            style={{ background: pin.colour, color: pin.colour }}
          />
          <span style={{
            fontSize: 10,
            fontWeight: 600,
            color: pin.colour,
            background: "var(--bg-surface)",
            padding: "2px 6px",
            borderRadius: 4,
            border: `1px solid ${pin.colour}30`,
            whiteSpace: "nowrap",
          }}>
            {pin.label}
          </span>
        </div>
      ))}

      <p style={{ fontSize: 12, color: "var(--text-muted)", position: "relative", zIndex: 1, marginTop: 60 }}>
        Integrate Leaflet / Google Maps for live locations
      </p>
    </div>
  );
}
