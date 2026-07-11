import React from "react";
import { COLOR } from "../constants/theme";

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  accent,
  disabled,
  compact,
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: compact ? 14 : 20, opacity: disabled ? 0.4 : 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 7 }}>
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: compact ? 11 : 12,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: COLOR.textMuted,
          }}
        >
          {label}
        </span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: compact ? 12.5 : 14, color: COLOR.textPrimary }}>
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          width: "100%",
          height: 4,
          borderRadius: 2,
          appearance: "none",
          background: `linear-gradient(to right, ${accent} ${pct}%, ${COLOR.hairline} ${pct}%)`,
          outline: "none",
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      />
      <style>{`
        input[type=range]::-webkit-slider-thumb {
          appearance: none;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: ${accent};
          border: 2px solid ${COLOR.bg};
          box-shadow: 0 0 0 1px ${accent};
          cursor: pointer;
        }
        input[type=range]::-moz-range-thumb {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: ${accent};
          border: 2px solid ${COLOR.bg};
          box-shadow: 0 0 0 1px ${accent};
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
