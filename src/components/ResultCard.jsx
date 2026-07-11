import React from "react";
import { COLOR } from "../constants/theme";
import { useCountUp } from "../hooks/useCountUp";
import { formatINR } from "../utils/format";

export function ResultCard({ label, value, accent, sub }) {
  const animated = useCountUp(value);
  return (
    <div style={{ background: COLOR.surfaceRaised, border: `1px solid ${COLOR.hairline}`, borderRadius: 10, padding: "16px 18px", flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, flexShrink: 0 }} />
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 11.5,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            color: COLOR.textMuted,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </span>
      </div>
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, color: COLOR.textPrimary, fontWeight: 500 }}>{formatINR(animated)}</div>
      {sub && <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: COLOR.textFaint, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
