import React from "react";
import { COLOR } from "../constants/theme";

export function Legend({ dot, label, dashed }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      {dashed ? (
        <span style={{ width: 14, height: 0, borderTop: `2px dashed ${dot}` }} />
      ) : (
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: dot }} />
      )}
      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: COLOR.textMuted }}>{label}</span>
    </div>
  );
}
