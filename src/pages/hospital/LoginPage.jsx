// src/pages/hospital/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, showToast } = useAppContext();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: POST /api/auth/login { email, password }
    await new Promise((r) => setTimeout(r, 700)); // simulate latency
    login();
    showToast("Welcome back, City Care Hospital!", "success");
    navigate("/hospital/dashboard");
  };

  return (
    <div className="page-content" style={{ display: "flex", justifyContent: "center" }}>
      <div className="animate-fadeup" style={{ width: "100%", maxWidth: 420 }}>

        {/* Logo area */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: "var(--teal)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: 14,
          }}>
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M13 3v20M3 13h20" stroke="#0c1a2e" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="heading-lg" style={{ marginBottom: 6 }}>Hospital Portal</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
            Sign in to manage your hospital's bed availability
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-xl)",
          padding: "36px 32px",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Top accent */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, var(--teal), var(--cyan))",
          }} />

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="form-group">
              <label>Hospital Email</label>
              <input
                className="form-control"
                type="email"
                placeholder="admin@cityhospital.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                className="form-control"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <a href="#forgot" style={{ fontSize: 13, color: "var(--teal)", textDecoration: "none" }}>
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              style={{ padding: "13px", fontSize: 15 }}
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign In to Dashboard"}
            </button>
          </form>

          <div style={{ marginTop: 20, textAlign: "center", fontSize: 13, color: "var(--text-muted)" }}>
            Need access?{" "}
            <a href="#register" style={{ color: "var(--teal)", textDecoration: "none" }}>
              Request registration
            </a>
          </div>
        </div>

        {/* Demo note */}
        <div className="alert alert-info" style={{ marginTop: 16, fontSize: 13 }}>
          ℹ Demo mode — enter any email & password to continue
        </div>
      </div>
    </div>
  );
}
