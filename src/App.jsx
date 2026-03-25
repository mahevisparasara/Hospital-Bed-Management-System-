// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/global.css";

// Context
import { AppProvider } from "./context/AppContext";

// Layout
import Navbar from "./components/common/Navbar";
import Toast  from "./components/common/Toast";

// ── User Pages ──────────────────────────────────────────────────────────────
import HomePage           from "./pages/user/HomePage";
import HospitalDetailPage from "./pages/user/HospitalDetailPage";

// ── Hospital Pages ──────────────────────────────────────────────────────────
import LoginPage       from "./pages/hospital/LoginPage";
import DashboardPage   from "./pages/hospital/DashboardPage";
import UpdateBedsPage  from "./pages/hospital/UpdateBedsPage";
import BedStatusPage   from "./pages/hospital/BedStatusPage";
import ActivityLogPage from "./pages/hospital/ActivityLogPage";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />

        <div className="page-wrapper">
          <Routes>
            {/* ── User routes ─────────────────────────────────── */}
            <Route path="/"               element={<HomePage />} />
            <Route path="/hospital/:id"   element={<HospitalDetailPage />} />

            {/* ── Hospital portal routes ───────────────────────── */}
            <Route path="/hospital/login"     element={<LoginPage />} />
            <Route path="/hospital/dashboard" element={<DashboardPage />} />
            <Route path="/hospital/update"    element={<UpdateBedsPage />} />
            <Route path="/hospital/status"    element={<BedStatusPage />} />
            <Route path="/hospital/log"       element={<ActivityLogPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Global toast notifications */}
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}
