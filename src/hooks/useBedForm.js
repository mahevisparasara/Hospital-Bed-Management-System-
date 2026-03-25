// src/hooks/useBedForm.js
// ─────────────────────────────────────────────────────────────────────────────
// Manages the hospital Update Bed Availability form.
//
// BACKEND INTEGRATION:
//   In handleSubmit, replace the console.log with:
//     POST /api/hospital/:id/beds  body: formData
//   Handle 200 → showToast("Updated successfully")
//   Handle errors → showToast("Update failed", "error")
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

const DEFAULTS = {
  generalBeds:    87,
  icuBeds:        12,
  oxygenBeds:      5,
  ventilatorBeds:  9,
  note:           "",
  updatedBy:      "Dr. R. Patel",
};

export function useBedForm(initial = DEFAULTS) {
  const [formData, setFormData] = useState(initial);
  const [saved,    setSaved]    = useState(false);
  const [loading,  setLoading]  = useState(false);

  const handleChange = (field) => (e) => {
    const value = e.target.type === "number"
      ? Math.max(0, Number(e.target.value))
      : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setLoading(true);

    // TODO: await api.post('/hospital/beds', formData)
    await new Promise((r) => setTimeout(r, 600)); // simulate network latency
    console.log("[BedTrack] Bed update payload:", formData);

    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  };

  const reset = () => setFormData(initial);

  return { formData, handleChange, handleSubmit, saved, loading, reset };
}
