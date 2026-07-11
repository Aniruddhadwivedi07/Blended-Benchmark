# ⚖️ Blended Benchmark

> **Two levels of blending, one honest portfolio benchmark number.**

[![Vite](https://img.shields.io/badge/Vite-5.4+-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-18.3+-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Recharts](https://img.shields.io/badge/Recharts-2.12+-22B5BF?style=flat-square&logo=chart&logoColor=white)](https://recharts.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

A modern, high-fidelity investment benchmarking dashboard designed to dismantle deceptive single-index comparisons. 

Standard benchmark comparisons (like pitching your entire portfolio directly against the **Nifty 50**) hide two significant mismatches:
1. **Asset Allocation Mismatch:** Your equity is only a portion of a diversified portfolio that also holds debt, gold, and cash.
2. **Cap-Segment Mismatch:** Your equity is likely distributed across Large, Mid, and Small-cap mutual funds/stocks rather than a single large-cap index.

**Blended Benchmark** solves this by calculating a double-blended benchmark CAGR, giving you an honest look at your real performance (real alpha) versus what a naive comparison would claim.

---

## ✨ Features

- 🛠️ **Two-Level Blending Engine:**
  - **Level 1 (Within Equity):** Combines Nifty 50 / Nifty 100 (Large Cap), Nifty Midcap 150, and Nifty Smallcap 250 with customized segment weights and CAGR assumptions.
  - **Level 2 (Total Portfolio):** Blends the composite equity rate with Debt indexes, Gold index, and Cash rates.
- 📈 **Interactive High-Fidelity Charting:** Powered by Recharts, visualize the growth trajectory of:
  - *Your Portfolio* (Actual CAGR)
  - *Blended Benchmark* (Double-blended custom benchmark)
  - *Naive Single-Index* (Standard flat benchmark)
- 🔢 **Real-Time Calculations:** Adjust Horizon (1-20 years), Existing Corpus, and Monthly SIP on the fly.
- ⚡ **Premium UI/UX:** Dark-mode design with fluid sliders, responsive grid layouts, and custom count-up animations for metrics.

---

## 🏗️ Folder Structure

```
Blended-Benchmark/
├── index.html            # Main HTML entry point & font loader
├── package.json          # Dependencies & scripts
├── vite.config.js        # Vite compilation configurations
├── .gitignore            # Git exclusions
├── README.md             # This documentation
└── src/
    ├── main.jsx          # App bootstrapping
    ├── App.jsx           # Main layout, state coordination, and chart rendering
    ├── index.css         # Global stylesheet & scrollbar overrides
    ├── components/       # Reusable interactive components
    │   ├── Slider.jsx    # Custom Range Slider with gradient track
    │   ├── Select.jsx    # Select Input for Index choices
    │   ├── ToggleRow.jsx # Cap split toggle switch
    │   ├── ResultCard.jsx# Animated outcome indicator
    │   └── Legend.jsx    # Custom Chart legend
    ├── constants/
    │   └── theme.js      # Design tokens (colors, initial rates, and definitions)
    ├── hooks/
    │   └── useCountUp.js # requestAnimationFrame custom hook for animations
    └── utils/
        ├── format.js     # Currency formatter (INR Lakh/Crore format)
        └── finance.js    # Financial math formulas (Future Value of SIP)
```

---

## 🧮 Mathematical Model

### 1. Double-Blended CAGR
The Blended Benchmark CAGR is computed in two successive stages:

$$\text{Equity CAGR} = w_{\text{large}}r_{\text{large}} + w_{\text{mid}}r_{\text{mid}} + w_{\text{small}}r_{\text{small}}$$

$$\text{Blended CAGR} = w_{\text{equity}}\text{Equity CAGR} + w_{\text{debt}}r_{\text{debt}} + w_{\text{gold}}r_{\text{gold}} + w_{\text{cash}}r_{\text{cash}}$$

Where:
* $w_i$ represents the percentage allocation of each asset/cap segment (summing to 100%).
* $r_i$ represents the corresponding annual interest rate or CAGR.

### 2. Systematic Investment Plan (SIP) Future Value
For each benchmark projection, the compound value of monthly investments (SIP) is computed using the future value of an annuity due formula:

$$FV = C \times (1 + r)^n + P \times \frac{(1 + r_m)^n - 1}{r_m} \times (1 + r_m)$$

Where:
* $C$ is the initial corpus.
* $P$ is the monthly SIP amount.
* $r$ is the annual rate.
* $r_m$ is the monthly compounding rate: $r_m = (1 + r)^{1/12} - 1$.
* $n$ is the total investment period in months ($12 \times \text{Years}$).

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher is recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Aniruddhadwivedi07/Blended-Benchmark.git
   cd Blended-Benchmark
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server locally:
   ```bash
   npm run dev
   ```
   Open your browser to the local URL (usually `http://localhost:5173`).

### Building for Production

Compile and optimize the project for production deployment:
```bash
npm run build
```
The output files will be built in the `dist/` directory, ready to be hosted on Netlify, Vercel, Firebase Hosting, or GitHub Pages.

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Disclaimer: For illustrative purposes only. CAGR rates represent customizable starting assumptions, not real-time or historical market data.*
