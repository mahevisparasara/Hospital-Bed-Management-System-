// src/context/AppContext.js
// ─────────────────────────────────────────────────────────────────────────────
// Provides shared UI state across the app:
//   - Hospital portal "auth" simulation (no real auth — UI only)
//   - Toast / notification state
//
// BACKEND INTEGRATION:
//   Replace the simulated login with a real API call:
//     POST /api/auth/login  → { token, hospital }
//   Store JWT in httpOnly cookie or secure localStorage.
//   Add token refresh logic and protected route middleware.
// ─────────────────────────────────────────────────────────────────────────────

import React, { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Simulated hospital portal session
  const [isHospitalLoggedIn, setIsHospitalLoggedIn] = useState(false);

  // Toast notification
  const [toast, setToast] = useState(null); // { message, type: "success"|"error"|"info" }

  const login  = useCallback(() => setIsHospitalLoggedIn(true),  []);
  const logout = useCallback(() => setIsHospitalLoggedIn(false), []);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  return (
    <AppContext.Provider value={{ isHospitalLoggedIn, login, logout, toast, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
