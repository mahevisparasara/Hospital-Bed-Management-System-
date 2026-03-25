// src/components/common/Toast.jsx
import React from "react";
import { useAppContext } from "../../context/AppContext";

export default function Toast() {
  const { toast } = useAppContext();
  if (!toast) return null;

  const iconMap = { success: "✓", error: "✕", info: "i" };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 999,
        background: "var(--bg-elevated)",
        border: "1px solid var(--border-hover)",
        borderRadius: "var(--r-lg)",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        boxShadow: "var(--shadow-elevated)",
        animation: "fadeUp 0.3s cubic-bezier(0.16,1,0.3,1) both",
        minWidth: 280,
        maxWidth: 380,
      }}
    >
      <div style={{
        width: 28, height: 28, borderRadius: "50%",
        background: toast.type === "success" ? "var(--status-green-bg)"
                  : toast.type === "error"   ? "var(--status-red-bg)"
                  : "rgba(56,189,248,0.12)",
        color: toast.type === "success" ? "var(--status-green)"
             : toast.type === "error"   ? "var(--status-red)"
             : "var(--cyan)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 700, fontSize: 13, flexShrink: 0,
      }}>
        {iconMap[toast.type] ?? "i"}
      </div>
      <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>
        {toast.message}
      </span>
    </div>
  );
}
