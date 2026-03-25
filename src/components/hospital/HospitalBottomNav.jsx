// src/components/hospital/HospitalBottomNav.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const TABS = [
  { path: "/hospital/dashboard", icon: "📊", label: "Dashboard"  },
  { path: "/hospital/update",    icon: "✏️",  label: "Update"    },
  { path: "/hospital/status",    icon: "🛏️",  label: "Status"    },
  { path: "/hospital/log",       icon: "📋",  label: "Log"       },
];

export default function HospitalBottomNav() {
  const navigate  = useNavigate();
  const { pathname } = useLocation();

  // Only show on authenticated hospital pages (not login)
  if (pathname === "/hospital/login") return null;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      background: "var(--surface)", borderTop: "1px solid var(--border)",
      display: "flex", zIndex: 99,
    }}>
      {TABS.map(({ path, icon, label }) => {
        const active = pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              flex: 1, padding: "12px 6px", border: "none",
              background: active ? "var(--blue-bg)" : "transparent",
              color: active ? "var(--blue-text)" : "var(--text2)",
              fontSize: 12, cursor: "pointer",
              fontFamily: "var(--font-base)", fontWeight: active ? 600 : 400,
              transition: "all .15s",
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 2 }}>{icon}</div>
            {label}
          </button>
        );
      })}
    </div>
  );
}
