// src/pages/hospital/ActivityLogPage.jsx
import React from "react";
import { useNavigate }    from "react-router-dom";
import HospitalLayout     from "../../components/hospital/HospitalLayout";
import { ACTIVITY_LOG }   from "../../data/activityLog";

const COLOUR_MAP = {
  green:  { bg: "var(--status-green-bg)",  border: "var(--status-green-border)",  text: "var(--status-green)"  },
  yellow: { bg: "var(--status-yellow-bg)", border: "var(--status-yellow-border)", text: "var(--status-yellow)" },
  red:    { bg: "var(--status-red-bg)",    border: "var(--status-red-border)",    text: "var(--status-red)"    },
  blue:   { bg: "rgba(56,189,248,0.12)",   border: "rgba(56,189,248,0.3)",        text: "var(--cyan)"          },
};

export default function ActivityLogPage() {
  const navigate = useNavigate();

  return (
    <HospitalLayout>
      <div className="page-content">

        <button className="back-link" onClick={() => navigate("/hospital/dashboard")}>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round"/>
          </svg>
          Back to Dashboard
        </button>

        <div style={{ marginBottom: 28 }}>
          <div className="label-caps" style={{ color: "var(--teal)", marginBottom: 6 }}>Hospital Portal</div>
          <h1 className="heading-lg">Activity Log</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 4 }}>
            History of all bed availability updates and system events.
          </p>
        </div>

        {/* Filter strip */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {["All", "General", "ICU", "Oxygen", "Ventilator"].map((f) => (
            <button
              key={f}
              style={{
                padding: "6px 14px",
                borderRadius: 20,
                fontSize: 12, fontWeight: 600,
                border: "1px solid var(--border)",
                background: f === "All" ? "var(--teal-subtle)" : "transparent",
                color: f === "All" ? "var(--teal)" : "var(--text-muted)",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                transition: "all .15s",
                borderColor: f === "All" ? "rgba(0,212,180,0.3)" : "var(--border)",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="card animate-fadeup">
          <div className="timeline">
            {ACTIVITY_LOG.map((item, i) => {
              const c = COLOUR_MAP[item.colour] ?? COLOUR_MAP.blue;
              return (
                <div key={item.id} className={`tl-row animate-fadeup delay-${Math.min(i + 1, 5)}`}>
                  <div
                    className="tl-icon"
                    style={{ background: c.bg, borderColor: c.border, color: c.text }}
                  >
                    {item.icon}
                  </div>
                  <div className="tl-body">
                    <div className="tl-title">{item.title}</div>
                    <div className="tl-desc">{item.description}</div>

                    {/* Change indicator */}
                    {item.previous !== null && item.current !== null && (
                      <div style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        marginTop: 6,
                        background: "var(--bg-elevated)",
                        border: "1px solid var(--border)",
                        borderRadius: 6, padding: "3px 10px",
                        fontSize: 12,
                      }}>
                        <span style={{ color: "var(--text-muted)" }}>{item.bedType}:</span>
                        <span style={{ color: "var(--text-secondary)", fontWeight: 600 }}>{item.previous}</span>
                        <span style={{ color: "var(--text-muted)" }}>→</span>
                        <span style={{
                          fontWeight: 700,
                          color: item.current > item.previous ? "var(--status-green)" : "var(--status-red)",
                        }}>
                          {item.current}
                        </span>
                      </div>
                    )}

                    <div className="tl-meta">
                      {item.time} &bull; Updated by {item.updatedBy}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
