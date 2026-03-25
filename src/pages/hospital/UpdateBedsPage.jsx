// src/pages/hospital/UpdateBedsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import HospitalLayout from "../../components/hospital/HospitalLayout";
import { useBedForm }  from "../../hooks/useBedForm";
import { useAppContext } from "../../context/AppContext";

const FIELDS = [
  { key: "generalBeds",    icon: "🛏",  label: "General Beds Available",  colour: "var(--teal)"          },
  { key: "icuBeds",        icon: "🏥",  label: "ICU Beds Available",       colour: "var(--cyan)"          },
  { key: "oxygenBeds",     icon: "💨",  label: "Oxygen Beds Available",    colour: "var(--status-green)"  },
  { key: "ventilatorBeds", icon: "⚙",  label: "Ventilators Available",    colour: "var(--status-yellow)" },
];

export default function UpdateBedsPage() {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const { formData, handleChange, handleSubmit, saved, loading, reset } = useBedForm();

  const onSubmit = async (e) => {
    await handleSubmit(e);
    showToast("Bed availability updated successfully!");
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
          <h1 className="heading-lg">Update Bed Availability</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 4 }}>
            Enter the current number of available beds for each category.
          </p>
        </div>

        {/* Number inputs grid */}
        <div
          className="animate-fadeup"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          {FIELDS.map(({ key, icon, label, colour }, i) => (
            <div
              key={key}
              className={`card animate-fadeup delay-${i + 1}`}
              style={{ textAlign: "center" }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <label style={{
                display: "block",
                fontSize: 12, fontWeight: 700,
                letterSpacing: "0.07em", textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: 12,
              }}>
                {label}
              </label>
              <input
                type="number"
                min="0"
                className="form-control form-control-number"
                style={{ color: colour }}
                value={formData[key]}
                onChange={handleChange(key)}
              />
            </div>
          ))}
        </div>

        {/* Meta fields */}
        <div className="card animate-fadeup delay-3" style={{ marginBottom: 24 }}>
          <h3 className="heading-sm" style={{ marginBottom: 18 }}>Update Details</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group">
              <label>Update Note (optional)</label>
              <input
                className="form-control"
                type="text"
                placeholder="e.g. Post evening rounds update"
                value={formData.note}
                onChange={handleChange("note")}
              />
            </div>
            <div className="form-group">
              <label>Updated By</label>
              <select className="form-control" value={formData.updatedBy} onChange={handleChange("updatedBy")}>
                <option>Dr. R. Patel</option>
                <option>Dr. K. Shah</option>
                <option>Dr. A. Mehta</option>
                <option>Admin</option>
                <option>Nursing Supervisor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="animate-fadeup delay-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={onSubmit}
            disabled={loading}
          >
            {loading ? "Saving…" : "Save Update"}
          </button>
          <button className="btn btn-ghost btn-lg" onClick={reset}>
            Reset
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => navigate("/hospital/dashboard")}>
            Cancel
          </button>
        </div>

        {saved && (
          <div className="alert alert-success animate-fadeup" style={{ marginTop: 16 }}>
            ✓ Bed availability updated successfully! Changes are reflected on the user portal.
          </div>
        )}
      </div>
    </HospitalLayout>
  );
}
