// src/components/user/SearchHero.jsx
import React, { useState } from "react";

/**
 * Hero banner with city/hospital search input.
 * @param {function} onSearch - callback(query: string)
 */
export default function SearchHero({ onSearch }) {
  const [query, setQuery] = useState("");

  const submit = () => onSearch(query);
  const onKey  = (e) => e.key === "Enter" && submit();

  return (
    <div
      className="animate-fadeup"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-xl)",
        padding: "40px 36px",
        marginBottom: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background:
          "radial-gradient(ellipse 70% 80% at 90% 50%, rgba(0,212,180,0.06) 0%, transparent 70%)," +
          "radial-gradient(ellipse 40% 60% at 10% 20%, rgba(56,189,248,0.04) 0%, transparent 70%)",
      }} />

      {/* Teal accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: "linear-gradient(90deg, var(--teal) 0%, var(--cyan) 100%)",
        borderRadius: "var(--r-xl) var(--r-xl) 0 0",
      }} />

      <div style={{ position: "relative" }}>
        <div className="label-caps" style={{ color: "var(--teal)", marginBottom: 10 }}>
          Real-time bed availability
        </div>
        <h1 className="heading-xl" style={{ marginBottom: 6 }}>
          Find Hospital Beds Near You
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 15, marginBottom: 28 }}>
          Search across hospitals in Gujarat — updated every few minutes
        </p>

        {/* Search row */}
        <div style={{ display: "flex", gap: 10, maxWidth: 600 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <svg
              style={{
                position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                width: 16, height: 16, color: "var(--text-muted)", pointerEvents: "none",
              }}
              fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              className="form-control"
              style={{ paddingLeft: 44, fontSize: 15 }}
              type="text"
              placeholder="Search by city or hospital name…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); onSearch(e.target.value); }}
              onKeyDown={onKey}
            />
          </div>
          <button className="btn btn-primary" onClick={submit}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
