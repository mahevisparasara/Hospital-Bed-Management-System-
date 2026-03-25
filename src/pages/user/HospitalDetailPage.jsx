// src/pages/user/HospitalDetailPage.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { HOSPITALS } from "../../data/hospitals";
import StatusBadge   from "../../components/common/StatusBadge";
import MapPlaceholder from "../../components/common/MapPlaceholder";

const BED_BREAKDOWN = [
  { key: "totalBeds",       label: "Total Beds",      colour: "var(--text-secondary)" },
  { key: "availableBeds",   label: "Available",       colour: "var(--teal)"           },
  { key: "icuBeds",         label: "ICU Beds",        colour: "var(--cyan)"           },
  { key: "oxygenBeds",      label: "Oxygen Beds",     colour: "var(--status-green)"   },
  { key: "ventilatorBeds",  label: "Ventilators",     colour: "var(--status-yellow)"  },
];

export default function HospitalDetailPage() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const hospital = HOSPITALS.find((h) => h.id === Number(id));

  if (!hospital) {
    return (
      <div className="page-content" style={{ textAlign: "center", paddingTop: 80 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🏥</div>
        <h2 className="heading-md" style={{ marginBottom: 8 }}>Hospital not found</h2>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  const {
    name, city, type, address, phone, email, website,
    totalBeds, availableBeds, icuBeds, oxygenBeds, ventilatorBeds,
    status, lastUpdated,
  } = hospital;

  return (
    <div className="page-content">
      {/* Back */}
      <button className="back-link" onClick={() => navigate("/")}>
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Home
      </button>

      {/* Hero card */}
      <div
        className="animate-fadeup"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-xl)",
          padding: "32px 36px",
          marginBottom: 20,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top accent */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, var(--teal), var(--cyan))`,
          borderRadius: "var(--r-xl) var(--r-xl) 0 0",
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
          <div>
            <h1 className="heading-xl" style={{ marginBottom: 8 }}>{name}</h1>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 14, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 5 }}>
                📍 {address}
              </span>
              {type && (
                <span style={{
                  fontSize: 12, fontWeight: 600,
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: 6, padding: "3px 10px",
                  color: "var(--text-secondary)",
                }}>
                  {type}
                </span>
              )}
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>🕐 Updated {lastUpdated}</span>
            </div>
          </div>
          <StatusBadge status={status} />
        </div>

        {/* Bed breakdown grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 12,
        }}>
          {BED_BREAKDOWN.map(({ key, label, colour }) => (
            <div key={key} style={{
              background: "var(--bg-elevated)",
              borderRadius: "var(--r-md)",
              padding: "18px 16px",
              textAlign: "center",
              border: "1px solid var(--border)",
            }}>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: 36, fontWeight: 800,
                color: colour, lineHeight: 1, marginBottom: 6,
              }}>
                {hospital[key]}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.05em" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact + Map row */}
      <div className="grid-2" style={{ marginBottom: 20 }}>

        {/* Contact card */}
        <div className="card animate-fadeup delay-1">
          <h3 className="heading-sm" style={{ marginBottom: 18 }}>Contact Information</h3>
          {[
            { label: "Phone",   value: phone,   icon: "📞" },
            { label: "Email",   value: email,   icon: "✉",  link: true },
            { label: "Website", value: website, icon: "🌐", link: true },
            { label: "City",    value: city,    icon: "📍" },
          ].map(({ label, value, icon, link }) => (
            <div key={label} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "11px 0",
              borderBottom: "1px solid var(--border)",
            }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", gap: 8, alignItems: "center" }}>
                {icon} {label}
              </span>
              <span style={{
                fontSize: 13, fontWeight: 500,
                color: link ? "var(--teal)" : "var(--text-primary)",
                textAlign: "right", maxWidth: 200,
              }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="animate-fadeup delay-2">
          <MapPlaceholder />
        </div>
      </div>

      {/* Action buttons */}
      <div className="animate-fadeup delay-3" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button className="btn btn-primary btn-lg">
          Request Admission
        </button>
        <button className="btn btn-danger btn-lg">
          🚨 Emergency Call
        </button>
        <button className="btn btn-ghost btn-lg" onClick={() => navigate("/")}>
          ← Back to List
        </button>
      </div>
    </div>
  );
}
