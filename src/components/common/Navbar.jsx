// src/components/common/Navbar.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

export default function Navbar() {
  const navigate     = useNavigate();
  const { pathname } = useLocation();
  const { isHospitalLoggedIn, logout } = useAppContext();

  const isHospitalSide = pathname.startsWith("/hospital");
  const isUserSide     = !isHospitalSide;

  const handleLogout = () => {
    logout();
    navigate("/hospital/login");
  };

  return (
    <header style={{
      background: "rgba(17, 34, 64, 0.95)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 200,
    }}>
      <div className="page-wrapper" style={{ display: "flex", alignItems: "center", height: 64, gap: 8 }}>

        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 10, marginRight: "auto",
          }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2v14M2 9h14" stroke="#0c1a2e" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800, fontSize: 18,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
          }}>
            BedTrack
          </span>
        </button>

        {/* Portal Toggle */}
        <div style={{
          display: "flex",
          background: "var(--bg-input)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-md)",
          padding: 3,
          gap: 2,
        }}>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "6px 16px",
              borderRadius: 8,
              border: "none",
              fontFamily: "var(--font-body)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s",
              background: isUserSide ? "var(--bg-elevated)" : "transparent",
              color: isUserSide ? "var(--teal)" : "var(--text-muted)",
            }}
          >
            User Portal
          </button>
          <button
            onClick={() => navigate(isHospitalLoggedIn ? "/hospital/dashboard" : "/hospital/login")}
            style={{
              padding: "6px 16px",
              borderRadius: 8,
              border: "none",
              fontFamily: "var(--font-body)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s",
              background: isHospitalSide ? "var(--bg-elevated)" : "transparent",
              color: isHospitalSide ? "var(--teal)" : "var(--text-muted)",
            }}
          >
            Hospital Portal
          </button>
        </div>

        {/* Hospital logout */}
        {isHospitalLoggedIn && isHospitalSide && (
          <button className="btn btn-ghost btn-sm" onClick={handleLogout} style={{ marginLeft: 8 }}>
            Sign Out
          </button>
        )}
      </div>
    </header>
  );
}
