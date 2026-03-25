// src/components/hospital/HospitalSidebar.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const NAV_ITEMS = [
  {
    path: "/hospital/dashboard",
    label: "Dashboard",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    path: "/hospital/update",
    label: "Update Beds",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/>
      </svg>
    ),
  },
  {
    path: "/hospital/status",
    label: "Bed Status",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    path: "/hospital/log",
    label: "Activity Log",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2Z"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
];

export default function HospitalSidebar() {
  const navigate     = useNavigate();
  const { pathname } = useLocation();
  const { logout }   = useAppContext();

  return (
    <aside style={{
      width: 220,
      flexShrink: 0,
      background: "var(--bg-surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--r-lg)",
      padding: "20px 12px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignSelf: "flex-start",
      position: "sticky",
      top: 88,
    }}>
      {/* Hospital label */}
      <div style={{
        padding: "8px 12px 16px",
        borderBottom: "1px solid var(--border)",
        marginBottom: 8,
      }}>
        <div className="label-caps" style={{ marginBottom: 4 }}>Hospital Portal</div>
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: 14, fontWeight: 700,
          color: "var(--teal)",
        }}>
          City Care Hospital
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Ahmedabad</div>
      </div>

      {/* Nav links */}
      {NAV_ITEMS.map(({ path, label, icon }) => {
        const active = pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: "var(--r-md)",
              border: "none",
              fontFamily: "var(--font-body)",
              fontSize: 14,
              fontWeight: active ? 600 : 400,
              cursor: "pointer",
              transition: "all 0.15s",
              textAlign: "left",
              background: active ? "var(--teal-subtle)" : "transparent",
              color: active ? "var(--teal)" : "var(--text-secondary)",
              borderLeft: active ? "2px solid var(--teal)" : "2px solid transparent",
            }}
          >
            <span style={{ opacity: active ? 1 : 0.6 }}>{icon}</span>
            {label}
          </button>
        );
      })}

      {/* Logout */}
      <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--border)" }}>
        <button
          onClick={() => { logout(); navigate("/hospital/login"); }}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px", borderRadius: "var(--r-md)",
            border: "none", fontFamily: "var(--font-body)",
            fontSize: 14, fontWeight: 400, cursor: "pointer",
            width: "100%", color: "var(--text-muted)",
            background: "transparent", transition: "all 0.15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "var(--status-red)"; e.currentTarget.style.background = "var(--status-red-bg)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
