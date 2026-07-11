import React, { useState, useMemo } from "react";
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { COLOR, INDEXES } from "./constants/theme";
import { formatINR } from "./utils/format";
import { fvSip } from "./utils/finance";
import { Slider } from "./components/Slider";
import { Select } from "./components/Select";
import { ToggleRow } from "./components/ToggleRow";
import { ResultCard } from "./components/ResultCard";
import { Legend } from "./components/Legend";

export default function App() {
  // top-level asset allocation
  const [equity, setEquity] = useState(60);
  const [debt, setDebt] = useState(30);
  const [gold, setGold] = useState(10);
  const cash = Math.max(0, 100 - equity - debt - gold);

  const [debtRate, setDebtRate] = useState(7);
  const [goldRate, setGoldRate] = useState(9);
  const [cashRate, setCashRate] = useState(6);

  // equity split mode
  const [equitySplit, setEquitySplit] = useState(true);

  // single-index mode
  const [singleIndexId, setSingleIndexId] = useState("nifty500");
  const [singleRate, setSingleRate] = useState(INDEXES.nifty500.rate);

  // cap-wise mode — mirrors the 20/50/30 large/mid/small example
  const [largePct, setLargePct] = useState(20);
  const [midPct, setMidPct] = useState(50);
  const smallPct = Math.max(0, 100 - largePct - midPct);

  const [largeIndexId, setLargeIndexId] = useState("nifty50");
  const midIndexId = "niftyMidcap150";
  const smallIndexId = "niftySmallcap250";

  const [largeRate, setLargeRate] = useState(INDEXES.nifty50.rate);
  const [midRate, setMidRate] = useState(INDEXES.niftyMidcap150.rate);
  const [smallRate, setSmallRate] = useState(INDEXES.niftySmallcap250.rate);

  const [portfolioRate, setPortfolioRate] = useState(10.5);
  const [naiveRate, setNaiveRate] = useState(12);

  const [corpus, setCorpus] = useState(500000);
  const [sip, setSip] = useState(10000);
  const [years, setYears] = useState(10);

  function updateEquity(v) {
    setEquity(Math.min(v, 100 - debt - gold));
  }
  function updateDebt(v) {
    setDebt(Math.min(v, 100 - equity - gold));
  }
  function updateGold(v) {
    setGold(Math.min(v, 100 - equity - debt));
  }
  function updateLarge(v) {
    setLargePct(Math.min(v, 100 - midPct));
  }
  function updateMid(v) {
    setMidPct(Math.min(v, 100 - largePct));
  }
  function onLargeIndexChange(id) {
    setLargeIndexId(id);
    setLargeRate(INDEXES[id].rate);
  }
  function onSingleIndexChange(id) {
    setSingleIndexId(id);
    setSingleRate(INDEXES[id].rate);
  }

  const equityBlendedRate = useMemo(() => {
    if (!equitySplit) return singleRate;
    return (largePct / 100) * largeRate + (midPct / 100) * midRate + (smallPct / 100) * smallRate;
  }, [equitySplit, singleRate, largePct, midPct, smallPct, largeRate, midRate, smallRate]);

  const blendedRate = useMemo(() => {
    return (equity / 100) * equityBlendedRate + (debt / 100) * debtRate + (gold / 100) * goldRate + (cash / 100) * cashRate;
  }, [equity, debt, gold, cash, equityBlendedRate, debtRate, goldRate, cashRate]);

  const calc = useMemo(() => {
    const rPortfolio = Math.pow(1 + portfolioRate / 100, 1 / 12) - 1;
    const rBlended = Math.pow(1 + blendedRate / 100, 1 / 12) - 1;
    const rNaive = Math.pow(1 + naiveRate / 100, 1 / 12) - 1;
    const totalMonths = years * 12;
    const data = [];
    for (let m = 0; m <= totalMonths; m += 1) {
      if (m % 3 === 0 || m === totalMonths) {
        const portfolio = corpus * Math.pow(1 + rPortfolio, m) + fvSip(sip, rPortfolio, m);
        const blended = corpus * Math.pow(1 + rBlended, m) + fvSip(sip, rBlended, m);
        const naive = corpus * Math.pow(1 + rNaive, m) + fvSip(sip, rNaive, m);
        data.push({ month: m, year: +(m / 12).toFixed(2), portfolio, blended, naive });
      }
    }
    const last = data[data.length - 1];
    return { data, final: last, fairAlpha: last.portfolio - last.blended, naiveGap: last.portfolio - last.naive };
  }, [corpus, sip, years, portfolioRate, blendedRate, naiveRate]);

  const equitySegments = equitySplit
    ? [
        { key: INDEXES[largeIndexId].name, pct: largePct, rate: largeRate, color: COLOR.large },
        { key: INDEXES[midIndexId].name, pct: midPct, rate: midRate, color: COLOR.mid },
        { key: INDEXES[smallIndexId].name, pct: smallPct, rate: smallRate, color: COLOR.small },
      ].filter((s) => s.pct > 0)
    : [{ key: INDEXES[singleIndexId].name, pct: 100, rate: singleRate, color: COLOR.large }];

  const assetSegments = [
    { key: "Equity", pct: equity, rate: equityBlendedRate, color: COLOR.large },
    { key: "Debt", pct: debt, rate: debtRate, color: COLOR.debt },
    { key: "Gold", pct: gold, rate: goldRate, color: COLOR.gold },
    { key: "Cash", pct: cash, rate: cashRate, color: COLOR.cash },
  ].filter((s) => s.pct > 0);

  return (
    <div style={{ background: COLOR.bg, minHeight: "100%", padding: "28px 18px", fontFamily: "Inter, sans-serif" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase", color: COLOR.blended, marginBottom: 10, fontWeight: 500 }}>
            Blended Benchmark
          </div>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 500,
              color: COLOR.textPrimary,
              margin: 0,
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
            }}
          >
            Two levels of blending, one honest number
          </h1>
          <p style={{ color: COLOR.textMuted, fontSize: 14.5, maxWidth: 640, marginTop: 10, lineHeight: 1.5 }}>
            A single "Nifty 50" comparison hides two mismatches at once: your
            equity may be split across large, mid, and small cap — each with
            very different index behavior — and equity itself is just one
            slice of a portfolio that also holds debt and gold. Blend
            within equity first, then blend equity into the full portfolio.
          </p>
        </div>

        <div className="bb-grid">
          {/* controls */}
          <div style={{ background: COLOR.surface, border: `1px solid ${COLOR.hairline}`, borderRadius: 14, padding: "22px 20px" }}>
            <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 14 }}>
              Your allocation
            </div>
            <Slider label="Equity" value={equity} onChange={updateEquity} min={0} max={100} step={5} suffix="%" accent={COLOR.large} />
            <Slider label="Debt" value={debt} onChange={updateDebt} min={0} max={100} step={5} suffix="%" accent={COLOR.debt} />
            <Slider label="Gold" value={gold} onChange={updateGold} min={0} max={100} step={5} suffix="%" accent={COLOR.gold} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12.5,
                color: COLOR.textFaint,
                marginTop: -8,
                marginBottom: 20,
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              <span>Cash / remainder</span>
              <span>{cash}%</span>
            </div>

            <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 4, paddingTop: 6, borderTop: `1px solid ${COLOR.hairline}` }}>
              Equity composition
            </div>
            <ToggleRow label="Split equity by market cap" checked={equitySplit} onChange={setEquitySplit} accent={COLOR.large} />

            {!equitySplit && (
              <Select label="Index" value={singleIndexId} onChange={onSingleIndexChange} options={["nifty50", "nifty100", "nifty500"]} />
            )}
            {!equitySplit && (
              <Slider label={`${INDEXES[singleIndexId].name} — CAGR`} value={singleRate} onChange={setSingleRate} min={0} max={20} step={0.5} suffix="%" accent={COLOR.large} compact />
            )}

            {equitySplit && (
              <>
                <Slider label="Large cap %" value={largePct} onChange={updateLarge} min={0} max={100} step={5} suffix="%" accent={COLOR.large} compact />
                <Select label="Large cap index" value={largeIndexId} onChange={onLargeIndexChange} options={["nifty50", "nifty100"]} />
                <Slider label={`${INDEXES[largeIndexId].name} — CAGR`} value={largeRate} onChange={setLargeRate} min={0} max={20} step={0.5} suffix="%" accent={COLOR.large} compact />

                <Slider label="Mid cap %" value={midPct} onChange={updateMid} min={0} max={100} step={5} suffix="%" accent={COLOR.mid} compact />
                <Slider label="Nifty Midcap 150 — CAGR" value={midRate} onChange={setMidRate} min={0} max={24} step={0.5} suffix="%" accent={COLOR.mid} compact />

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: COLOR.textFaint, marginBottom: 10, fontFamily: "'IBM Plex Mono', monospace" }}>
                  <span>Small cap %</span>
                  <span>{smallPct}%</span>
                </div>
                <Slider label="Nifty Smallcap 250 — CAGR" value={smallRate} onChange={setSmallRate} min={0} max={28} step={0.5} suffix="%" accent={COLOR.small} compact />
              </>
            )}

            <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 14, paddingTop: 10, borderTop: `1px solid ${COLOR.hairline}` }}>
              Other asset benchmarks
            </div>
            <Slider label="Debt index" value={debtRate} onChange={setDebtRate} min={0} max={12} step={0.5} suffix="%" accent={COLOR.debt} />
            <Slider label="Gold" value={goldRate} onChange={setGoldRate} min={0} max={16} step={0.5} suffix="%" accent={COLOR.gold} />
            <Slider label="Cash / liquid" value={cashRate} onChange={setCashRate} min={0} max={10} step={0.5} suffix="%" accent={COLOR.cash} />

            <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 14, paddingTop: 10, borderTop: `1px solid ${COLOR.hairline}` }}>
              Comparison inputs
            </div>
            <Slider label="Your portfolio — actual CAGR" value={portfolioRate} onChange={setPortfolioRate} min={0} max={20} step={0.5} suffix="%" accent={COLOR.portfolio} />
            <Slider label="Naive single-index (e.g. Nifty 50)" value={naiveRate} onChange={setNaiveRate} min={0} max={20} step={0.5} suffix="%" accent={COLOR.naive} />
            <Slider label="Existing corpus" value={corpus} onChange={setCorpus} min={50000} max={5000000} step={10000} suffix="" accent={COLOR.textPrimary} />
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: COLOR.textFaint, marginTop: -14, marginBottom: 18 }}>{formatINR(corpus)}</div>
            <Slider label="Monthly SIP" value={sip} onChange={setSip} min={0} max={100000} step={500} suffix="" accent={COLOR.textPrimary} />
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: COLOR.textFaint, marginTop: -14, marginBottom: 18 }}>{formatINR(sip)} / month</div>
            <Slider label="Horizon" value={years} onChange={setYears} min={1} max={20} step={1} suffix=" yrs" accent={COLOR.textPrimary} />
          </div>

          {/* right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* equity build-up */}
            <div style={{ background: COLOR.surface, border: `1px solid ${COLOR.hairline}`, borderRadius: 14, padding: "20px 20px 18px 20px" }}>
              <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 12 }}>
                Step 1 — blend within equity
              </div>
              <div style={{ display: "flex", width: "100%", height: 30, borderRadius: 8, overflow: "hidden", marginBottom: 12 }}>
                {equitySegments.map((s) => (
                  <div key={s.key} style={{ width: `${s.pct}%`, background: s.color, transition: "width 0.3s ease" }} />
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", marginBottom: 14 }}>
                {equitySegments.map((s) => (
                  <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color }} />
                    <span style={{ color: COLOR.textMuted }}>{s.key}</span>
                    <span style={{ color: COLOR.textFaint }}>
                      {s.pct}% × {s.rate}%
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, paddingTop: 12, borderTop: `1px solid ${COLOR.hairline}` }}>
                <span style={{ fontSize: 12, color: COLOR.textMuted, textTransform: "uppercase", letterSpacing: "0.04em" }}>Equity blended rate</span>
                <span style={{ fontFamily: "'Fraunces', serif", fontSize: 22, color: COLOR.large, fontWeight: 500 }}>{equityBlendedRate.toFixed(2)}%</span>
              </div>
            </div>

            {/* portfolio build-up */}
            <div style={{ background: COLOR.surface, border: `1px solid ${COLOR.hairline}`, borderRadius: 14, padding: "20px 20px 18px 20px" }}>
              <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textFaint, marginBottom: 12 }}>
                Step 2 — blend equity into the portfolio
              </div>
              <div style={{ display: "flex", width: "100%", height: 30, borderRadius: 8, overflow: "hidden", marginBottom: 12 }}>
                {assetSegments.map((s) => (
                  <div key={s.key} style={{ width: `${s.pct}%`, background: s.color, transition: "width 0.3s ease" }} />
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", marginBottom: 14 }}>
                {assetSegments.map((s) => (
                  <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color }} />
                    <span style={{ color: COLOR.textMuted }}>{s.key}</span>
                    <span style={{ color: COLOR.textFaint }}>
                      {s.pct}% × {s.rate.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, paddingTop: 12, borderTop: `1px solid ${COLOR.hairline}` }}>
                <span style={{ fontSize: 12, color: COLOR.textMuted, textTransform: "uppercase", letterSpacing: "0.04em" }}>Blended benchmark</span>
                <span style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: COLOR.blended, fontWeight: 500 }}>{blendedRate.toFixed(2)}%</span>
                <span style={{ fontSize: 12, color: COLOR.textFaint }}>vs {naiveRate}% naive single-index</span>
              </div>
            </div>

            {/* chart */}
            <div style={{ background: COLOR.surface, border: `1px solid ${COLOR.hairline}`, borderRadius: 14, padding: "20px 8px 8px 4px" }}>
              <div style={{ display: "flex", gap: 18, padding: "0 16px 14px 16px", flexWrap: "wrap" }}>
                <Legend dot={COLOR.portfolio} label="Your portfolio" />
                <Legend dot={COLOR.blended} label="Blended benchmark" />
                <Legend dot={COLOR.naive} label="Naive single-index" dashed />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={calc.data} margin={{ top: 6, right: 18, left: 4, bottom: 4 }}>
                  <CartesianGrid stroke={COLOR.hairline} vertical={false} />
                  <XAxis
                    dataKey="year"
                    tickFormatter={(v) => `Y${v}`}
                    stroke={COLOR.textFaint}
                    tick={{ fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}
                    tickLine={false}
                    axisLine={{ stroke: COLOR.hairline }}
                  />
                  <YAxis
                    tickFormatter={(v) => formatINR(v)}
                    stroke={COLOR.textFaint}
                    tick={{ fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                    width={64}
                  />
                  <Tooltip
                    contentStyle={{ background: COLOR.surfaceRaised, border: `1px solid ${COLOR.hairline}`, borderRadius: 8, fontFamily: "Inter, sans-serif", fontSize: 12 }}
                    labelStyle={{ color: COLOR.textMuted }}
                    formatter={(value, name) => [formatINR(value), name]}
                    labelFormatter={(v) => `Year ${v}`}
                  />
                  <Line type="monotone" dataKey="naive" stroke={COLOR.naive} strokeWidth={1.5} strokeDasharray="4 3" dot={false} name="Naive single-index" />
                  <Line type="monotone" dataKey="blended" stroke={COLOR.blended} strokeWidth={2.5} dot={false} name="Blended benchmark" />
                  <Line type="monotone" dataKey="portfolio" stroke={COLOR.portfolio} strokeWidth={2.5} dot={false} name="Your portfolio" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <ResultCard label="Your portfolio" value={calc.final.portfolio} accent={COLOR.portfolio} sub={`after ${years} yrs`} />
              <ResultCard label="Blended benchmark" value={calc.final.blended} accent={COLOR.blended} sub={`after ${years} yrs`} />
              <ResultCard label="Naive single-index" value={calc.final.naive} accent={COLOR.naive} sub={`after ${years} yrs`} />
            </div>

            <div style={{ background: COLOR.surfaceRaised, border: `1px solid ${COLOR.blended}44`, borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textMuted, marginBottom: 4 }}>
                    Real alpha vs blended benchmark
                  </div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: calc.fairAlpha >= 0 ? COLOR.large : COLOR.down, fontWeight: 500 }}>
                    {calc.fairAlpha >= 0 ? "+" : ""}
                    {formatINR(calc.fairAlpha)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11.5, letterSpacing: "0.04em", textTransform: "uppercase", color: COLOR.textMuted, marginBottom: 4 }}>
                    What the naive comparison would claim
                  </div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: COLOR.naive, fontWeight: 500 }}>
                    {calc.naiveGap >= 0 ? "+" : ""}
                    {formatINR(calc.naiveGap)}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: COLOR.textFaint, marginTop: 12, lineHeight: 1.5 }}>
                Two blends, one after another: equity is blended across cap
                segments first, then rolled into the full asset mix. Compare
                that number to a flat Nifty 50 line and the gap tells you how
                much of your "performance" was really just a benchmarking
                mismatch.
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24, fontSize: 11.5, color: COLOR.textFaint, lineHeight: 1.6, borderTop: `1px solid ${COLOR.hairline}`, paddingTop: 14 }}>
          Illustrative only. Index CAGRs are assumed starting points, not
          live or historical data — a production version would pull real
          index returns and rebalance weights over time. Not investment
          advice.
        </div>
      </div>
    </div>
  );
}
