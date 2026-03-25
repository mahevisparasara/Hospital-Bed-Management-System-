// src/hooks/useBedStatus.js
// ─────────────────────────────────────────────────────────────────────────────
// Manages the inline-edit bed status table state.
//
// BACKEND INTEGRATION:
//   saveEdit → PATCH /api/hospital/:id/beds/:type  { available: newValue }
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { deriveStatus } from "../data/hospitals";

const INITIAL_ROWS = [
  { key: "general",    label: "General Beds",  total: 200, available: 37  },
  { key: "icu",        label: "ICU Beds",       total: 32,  available: 12  },
  { key: "oxygen",     label: "Oxygen Beds",    total: 45,  available: 5   },
  { key: "ventilator", label: "Ventilators",    total: 18,  available: 9   },
];

export function useBedStatus() {
  const [rows,    setRows]    = useState(INITIAL_ROWS);
  const [editing, setEditing] = useState(null); // key of row being edited
  const [editVal, setEditVal] = useState("");

  const rowsWithDerived = rows.map((r) => ({
    ...r,
    occupied: r.total - r.available,
    status:   deriveStatus(r.available),
  }));

  const startEdit = (key, currentAvailable) => {
    setEditing(key);
    setEditVal(String(currentAvailable));
  };

  const cancelEdit = () => setEditing(null);

  const saveEdit = (key) => {
    const newVal = Math.max(0, parseInt(editVal, 10) || 0);
    setRows((prev) =>
      prev.map((r) => (r.key === key ? { ...r, available: newVal } : r))
    );
    setEditing(null);
    // TODO: PATCH /api/hospital/:id/beds/:key  { available: newVal }
  };

  return {
    rows: rowsWithDerived,
    editing, editVal, setEditVal,
    startEdit, cancelEdit, saveEdit,
  };
}
