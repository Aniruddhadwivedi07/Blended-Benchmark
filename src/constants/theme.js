// Design tokens shared with the rebalancing simulator
export const COLOR = {
  bg: "#0B0F0D",
  surface: "#121613",
  surfaceRaised: "#171C19",
  hairline: "#242B27",
  textPrimary: "#EDEFEA",
  textMuted: "#8B948E",
  textFaint: "#5B6560",
  debt: "#5B84B1",
  gold: "#D9A441",
  cash: "#6B7570",
  portfolio: "#EDEFEA",
  blended: "#5B84B1",
  naive: "#D9A441",
  large: "#3FA796", // spruce green
  mid: "#4FC0A8", // lighter teal
  small: "#8FE0C9", // pale mint — cap risk gradient, dark to light = large to small
  down: "#C9564D",
};

// Illustrative long-run CAGR assumptions, editable in the UI. Not live data.
export const INDEXES = {
  nifty50: { name: "Nifty 50", rate: 12, cap: "large" },
  nifty100: { name: "Nifty 100", rate: 12.5, cap: "large" },
  nifty500: { name: "Nifty 500", rate: 13, cap: "broad" },
  niftyMidcap150: { name: "Nifty Midcap 150", rate: 16, cap: "mid" },
  niftySmallcap250: { name: "Nifty Smallcap 250", rate: 18, cap: "small" },
};
