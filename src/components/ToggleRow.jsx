import React from "react";
import { COLOR } from "../constants/theme";

export function ToggleRow({ label, checked, onChange, accent }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        padding: "4px 0 16px 0",
      }}
    >
      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: COLOR.textPrimary }}>{label}</span>
      <div
        style={{
          width: 34,
          height: 19,
          borderRadius: 999,
          background: checked ? accent : COLOR.hairline,
          position: "relative",
          transition: "background 0.2s ease",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 2,
            left: checked ? 17 : 2,
            width: 15,
            height: 15,
            borderRadius: "50%",
            background: COLOR.textPrimary,
            transition: "left 0.2s ease",
          }}
        />
      </div>
    </div>
  );
}
