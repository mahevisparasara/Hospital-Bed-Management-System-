// src/pages/hospital/DashboardPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import HospitalLayout from "../../components/hospital/HospitalLayout";
import StatCard       from "../../components/common/StatCard";
import OccupancyBar   from "../../components/common/OccupancyBar";

// TODO: Replace with GET /api/hospital/me/stats
const STATS = {
  totalBeds:     250,
  availableBeds: 87,
  icuBeds:       12,
  oxygenBeds:    5,
  ventilatorBeds:9,
  genOccupied:   163, genTotal: 200,
  icuOccupied:   20,  icuTotal:  32,
  oxyOccupied:   40,  oxyTotal:  45,
  ventOccupied:  9,   ventTotal: 18,
};

const RECENT = [
  { type: "ICU Beds",     prev: 22,  curr: 20,  time: "2:45 PM",  by: "Dr. R. Patel" },
  { type: "Oxygen Beds",  prev: 38,  curr: 40,  time: "11:30 AM", by: "Admin"         },
  { type: "General Beds", prev: 170, curr: 163, time: "9:00 AM",  by: "Dr. K. Shah"  },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <HospitalLayout>
      <div className="page-content">

        {/* Page header */}
        <div style={{ marginBottom: 28 }}>
          <div className="label-caps" style={{ color: "var(--teal)", marginBottom: 6 }}>
            Hospital Dashboard
          </div>
          <h1 className="heading-lg">City Care Hospital</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
            Ahmedabad &bull; Last updated: Today, 2:45 PM
          </p>
        </div>

        {/* Stats */}
        <div className="grid-stats animate-fadeup" style={{ marginBottom: 24 }}>
          <StatCard value={STATS.totalBeds}      label="Total Beds"   colour="muted"  delay={1} />
          <StatCard value={STATS.availableBeds}  label="Available"    colour="green"  delay={2} />
          <StatCard value={STATS.icuBeds}        label="ICU Beds"     colour="cyan"   delay={3} />
          <StatCard value={STATS.oxygenBeds}     label="Oxygen Beds"  colour="teal"   delay={4} />
          <StatCard value={STATS.ventilatorBeds} label="Ventilators"  colour="yellow" delay={5} />
        </div>

        <div className="grid-2 animate-fadeup delay-2" style={{ marginBottom: 24 }}>

          {/* Occupancy chart */}
          <div className="card">
            <h3 className="heading-sm" style={{ marginBottom: 18 }}>Bed Occupancy</h3>
            <OccupancyBar label="General Beds"  occupied={STATS.genOccupied}  total={STATS.genTotal}  />
            <OccupancyBar label="ICU Beds"       occupied={STATS.icuOccupied}  total={STATS.icuTotal}  />
            <OccupancyBar label="Oxygen Beds"    occupied={STATS.oxyOccupied}  total={STATS.oxyTotal}  />
            <OccupancyBar label="Ventilators"    occupied={STATS.ventOccupied} total={STATS.ventTotal} />
          </div>

          {/* Quick actions */}
          <div className="card">
            <h3 className="heading-sm" style={{ marginBottom: 18 }}>Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                className="btn btn-primary btn-full"
                onClick={() => navigate("/hospital/update")}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/>
                </svg>
                Update Bed Availability
              </button>
              <button
                className="btn btn-secondary btn-full"
                onClick={() => navigate("/hospital/status")}
              >
                Manage Bed Status
              </button>
              <button
                className="btn btn-ghost btn-full"
                onClick={() => navigate("/hospital/log")}
              >
                View Activity Log
              </button>
            </div>
          </div>
        </div>

        {/* Recent updates table */}
        <div className="tbl-container animate-fadeup delay-3">
          <div className="tbl-header">
            <h3 className="heading-sm">Recent Updates</h3>
          </div>
          <table>
            <thead>
              <tr>
                <th>Bed Type</th>
                <th>Previous</th>
                <th>Updated To</th>
                <th>Time</th>
                <th>Updated By</th>
              </tr>
            </thead>
            <tbody>
              {RECENT.map((row, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{row.type}</td>
                  <td style={{ color: "var(--text-muted)" }}>{row.prev}</td>
                  <td>
                    <span style={{
                      color: row.curr > row.prev ? "var(--status-green)" : "var(--status-red)",
                      fontWeight: 700,
                    }}>
                      {row.curr > row.prev ? "▲" : "▼"} {row.curr}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{row.time}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{row.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
}
