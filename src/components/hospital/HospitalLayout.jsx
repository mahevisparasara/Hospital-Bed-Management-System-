// src/components/hospital/HospitalLayout.jsx
// Wraps all authenticated hospital portal pages with the sidebar.
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import HospitalSidebar from "./HospitalSidebar";

export default function HospitalLayout({ children }) {
  const { isHospitalLoggedIn } = useAppContext();
  const navigate = useNavigate();

  // Redirect to login if not logged in (UI guard only)
  if (!isHospitalLoggedIn) {
    // Use effect-free redirect on render — acceptable for UI prototype
    setTimeout(() => navigate("/hospital/login"), 0);
    return null;
  }

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <HospitalSidebar />
      <main style={{ flex: 1, minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
}
