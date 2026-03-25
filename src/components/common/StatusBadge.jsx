// src/components/common/StatusBadge.jsx
import React from "react";
import { STATUS_LABELS } from "../../data/hospitals";

/**
 * Coloured pill badge for bed availability status.
 * @param {"green"|"yellow"|"red"} status
 * @param {boolean} pulse - animate the dot (default true)
 */
export default function StatusBadge({ status, pulse = true }) {
  return (
    <span className={`badge badge-${status}`}>
      <span
        className="badge-dot"
        style={pulse ? {} : { animation: "none" }}
      />
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
