import React from "react";
import { COLOR, INDEXES } from "../constants/theme";

export function Select({ label, value, onChange, options, accent }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 11,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: COLOR.textMuted,
          marginBottom: 7,
        }}
      >
        {label}
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: COLOR.surfaceRaised,
          border: `1px solid ${COLOR.hairline}`,
          borderRadius: 7,
          color: COLOR.textPrimary,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12.5,
          padding: "8px 10px",
          outline: "none",
        }}
      >
        {options.map((id) => (
          <option key={id} value={id} style={{ background: COLOR.surfaceRaised }}>
            {INDEXES[id].name}
          </option>
        ))}
      </select>
    </div>
  );
}
