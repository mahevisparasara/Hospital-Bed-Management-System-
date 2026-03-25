// src/pages/hospital/BedStatusPage.jsx
import React from "react";
import { useNavigate }   from "react-router-dom";
import HospitalLayout    from "../../components/hospital/HospitalLayout";
import StatusBadge       from "../../components/common/StatusBadge";
import { useBedStatus }  from "../../hooks/useBedStatus";
import { useAppContext } from "../../context/AppContext";

export default function BedStatusPage() {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const {
    rows, editing, editVal, setEditVal,
    startEdit, cancelEdit, saveEdit,
  } = useBedStatus();

  const handleSave = (key) => {
    saveEdit(key);
    showToast("Bed status updated!");
  };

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
          <h1 className="heading-lg">Bed Status Management</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 4 }}>
            View and edit available bed counts per category.
          </p>
        </div>

        <div className="tbl-container animate-fadeup">
          <div className="tbl-header">
            <h3 className="heading-sm">Current Bed Status</h3>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-ghost btn-sm">Export CSV</button>
              <button className="btn btn-ghost btn-sm">Print</button>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Bed Type</th>
                <th>Total</th>
                <th>Occupied</th>
                <th>Available</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <React.Fragment key={row.key}>
                  {/* Main row */}
                  <tr>
                    <td style={{ fontWeight: 600 }}>{row.label}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{row.total}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{row.occupied}</td>
                    <td>
                      <span style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 17, fontWeight: 800,
                        color: row.available === 0 ? "var(--status-red)"
                             : row.available < 15 ? "var(--status-yellow)"
                             : "var(--teal)",
                      }}>
                        {row.available}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={row.status} pulse={false} />
                    </td>
                    <td>
                      {editing === row.key ? (
                        <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>
                          Cancel
                        </button>
                      ) : (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => startEdit(row.key, row.available)}
                        >
                          Edit
                        </button>
                      )}
                    </td>
                  </tr>

                  {/* Inline edit row */}
                  {editing === row.key && (
                    <tr>
                      <td colSpan={6} style={{ padding: "0 20px 12px" }}>
                        <div style={{
                          background: "var(--teal-subtle)",
                          border: "1px solid rgba(0,212,180,0.25)",
                          borderRadius: "var(--r-md)",
                          padding: "14px 16px",
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          flexWrap: "wrap",
                        }}>
                          <span style={{ fontSize: 13, color: "var(--teal)", fontWeight: 600 }}>
                            New available count for {row.label}:
                          </span>
                          <input
                            type="number"
                            min="0"
                            max={row.total}
                            value={editVal}
                            onChange={(e) => setEditVal(e.target.value)}
                            autoFocus
                            style={{
                              width: 90,
                              padding: "8px 12px",
                              borderRadius: "var(--r-sm)",
                              border: "1px solid rgba(0,212,180,0.4)",
                              background: "var(--bg-input)",
                              color: "var(--teal)",
                              fontFamily: "var(--font-display)",
                              fontSize: 18, fontWeight: 800,
                              textAlign: "center",
                              outline: "none",
                            }}
                          />
                          <button className="btn btn-primary btn-sm" onClick={() => handleSave(row.key)}>
                            Save
                          </button>
                          <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
}
