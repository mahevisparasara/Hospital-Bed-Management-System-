// src/pages/user/HomePage.jsx
import React from "react";
import SearchHero  from "../../components/user/SearchHero";
import FilterBar   from "../../components/user/FilterBar";
import HospitalCard from "../../components/user/HospitalCard";
import StatCard    from "../../components/common/StatCard";
import { useHospitals } from "../../hooks/useHospitals";

export default function HomePage() {
  const {
    filtered, summary,
    setQuery, filter, setFilter,
  } = useHospitals();

  return (
    <div className="page-content">

      <SearchHero onSearch={setQuery} />

      {/* Summary stats */}
      <div className="grid-stats" style={{ marginBottom: 28 }}>
        <StatCard value={summary.totalHospitals} label="Total Hospitals"  colour="teal"   delay={1} />
        <StatCard value={summary.totalAvailable} label="Beds Available"   colour="green"  delay={2} />
        <StatCard value={summary.totalICU}        label="ICU Available"   colour="cyan"   delay={3} />
        <StatCard value={summary.totalFull}       label="Hospitals Full"  colour="red"    delay={4} />
      </div>

      <FilterBar activeFilter={filter} onFilterChange={setFilter} />

      {/* Results header */}
      <div className="section-header">
        <h2 className="heading-md">Hospitals</h2>
        <span className="section-sub">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Hospital grid */}
      {filtered.length === 0 ? (
        <div style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-lg)",
          padding: "60px 24px",
          textAlign: "center",
          color: "var(--text-secondary)",
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div className="heading-sm" style={{ marginBottom: 6 }}>No hospitals found</div>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>
            Try a different city or clear your filters
          </p>
        </div>
      ) : (
        <div className="grid-cards">
          {filtered.map((h, i) => (
            <HospitalCard key={h.id} hospital={h} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
