import { useState, useEffect, useRef } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

function NavDropdown({ currentPage }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function go(path) {
    setOpen(false);
    navigate(path);
  }

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "'DM Mono', monospace", fontSize: 14, color: COLORS.text, letterSpacing: "0.04em" }}
      >
        prerogativeai.com
        <span style={{ color: COLORS.muted, fontSize: 10 }}>▾</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 10px)", left: 0, background: COLORS.darkSurface, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.4)", zIndex: 100, minWidth: 140, overflow: "hidden" }}>
          {[{ label: "Home", path: "/" }, { label: "Models", path: "/models" }].map(({ label, path }) => (
            <button
              key={path}
              onClick={() => go(path)}
              style={{ display: "block", width: "100%", textAlign: "left", background: currentPage === path ? "rgba(82,183,136,0.08)" : "none", border: "none", color: currentPage === path ? COLORS.wintergreenLight : COLORS.mutedLight, fontFamily: "'DM Mono', monospace", fontSize: 13, padding: "10px 16px", cursor: "pointer", letterSpacing: "0.04em" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
import HomePage from "./pages/HomePage.jsx";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, ScatterChart, Scatter, ZAxis } from "recharts";

const COLORS = {
  wintergreen: "#2D6A4F",
  wintergreenLight: "#52B788",
  wintergreenDim: "#1B4332",
  wintergreenGlow: "#40916C",
  frost: "#D8F3DC",
  frostDim: "#95D5B2",
  dark: "#0A0F0D",
  darkSurface: "#111A15",
  darkCard: "#162019",
  darkBorder: "#1E3428",
  muted: "#5A7A64",
  mutedLight: "#8FB5A0",
  text: "#C8E6C9",
  textDim: "#6B9E7A",
  amber: "#E9C46A",
  danger: "#E76F51",
  dangerDim: "#9B3A22",
};

const shapValues = [
  { feature: "fema_claims_mean", value: 2.861, label: "Historical claims avg" },
  { feature: "applications", value: 0.116, label: "Applications filed" },
  { feature: "tsa_eligible_rate", value: 0.010, label: "TSA eligible rate" },
  { feature: "median_household_income", value: 0.003, label: "Median income" },
  { feature: "pct_crowded_housing", value: 0.003, label: "Crowded housing %" },
  { feature: "pct_hispanic", value: 0.003, label: "Hispanic pop %" },
  { feature: "housing_units", value: 0.003, label: "Housing units" },
  { feature: "pct_no_vehicle", value: 0.003, label: "No vehicle %" },
  { feature: "pct_poverty", value: 0.002, label: "Poverty rate %" },
  { feature: "pct_multi_unit", value: 0.002, label: "Multi-unit housing %" },
];

const fairnessData = [
  { group: "High Black pop", mae: 144.7, error: 65.9, category: "race", severity: "high" },
  { group: "Med Black pop", mae: 100.4, error: 39.0, category: "race", severity: "med" },
  { group: "Low Black pop", mae: 76.3, error: 33.1, category: "race", severity: "low" },
  { group: "Low income", mae: 131.4, error: 70.5, category: "income", severity: "high" },
  { group: "Med income", mae: 104.7, error: 36.0, category: "income", severity: "med" },
  { group: "High income", mae: 85.0, error: 31.4, category: "income", severity: "low" },
  { group: "High poverty", mae: 135.6, error: 67.6, category: "poverty", severity: "high" },
  { group: "Med poverty", mae: 114.3, error: 48.6, category: "poverty", severity: "med" },
  { group: "Low poverty", mae: 71.3, error: 21.9, category: "poverty", severity: "low" },
];

const radarData = [
  { subject: "Income", A: 82, B: 34 },
  { subject: "Poverty", A: 78, B: 41 },
  { subject: "Race", A: 71, B: 29 },
  { subject: "Housing", A: 65, B: 52 },
  { subject: "Mobility", A: 59, B: 48 },
  { subject: "Language", A: 44, B: 61 },
];

const storms = [
  { name: "Katrina", year: 2005, state: "LA/MS/AL" },
  { name: "Rita", year: 2005, state: "TX/LA" },
  { name: "Gustav", year: 2008, state: "LA" },
  { name: "Ike", year: 2008, state: "TX/LA" },
  { name: "Harvey", year: 2017, state: "TX" },
  { name: "Irma", year: 2017, state: "FL" },
  { name: "Michael", year: 2018, state: "FL" },
  { name: "Laura", year: 2020, state: "LA" },
  { name: "Ida", year: 2021, state: "LA" },
  { name: "Ian", year: 2022, state: "FL" },
];

const models = [
  {
    id: "aura",
    name: "AURA",
    tagline: "AI for Urban Resilience & Alerts",
    description: "Census-tract–level hurricane impact prediction across Gulf Coast communities. Integrates FEMA, NOAA, and social vulnerability data.",
    status: "active",
    tags: ["Risk Modeling", "Geospatial", "Explainable AI"],
    stats: { r2: "0.924", tracts: "5,668", storms: "14", mae: "265" },
  },
];

function Tag({ children, variant = "default" }) {
  const styles = {
    default: { background: COLORS.darkBorder, color: COLORS.mutedLight, border: `0.5px solid ${COLORS.darkBorder}` },
    active: { background: "rgba(82,183,136,0.12)", color: COLORS.wintergreenLight, border: `0.5px solid rgba(82,183,136,0.3)` },
    warning: { background: "rgba(231,111,81,0.12)", color: "#E9967A", border: `0.5px solid rgba(231,111,81,0.3)` },
  };
  return (
    <span style={{ ...styles[variant], fontSize: 11, fontFamily: "'DM Mono', monospace", padding: "2px 8px", borderRadius: 4, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function StatCard({ label, value, sub }) {
  return (
    <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "14px 18px", flex: 1, minWidth: 0 }}>
      <div style={{ color: COLORS.muted, fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", marginBottom: 6, textTransform: "uppercase" }}>{label}</div>
      <div style={{ color: COLORS.wintergreenLight, fontSize: 26, fontWeight: 600, fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ color: COLORS.textDim, fontSize: 11, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
      <div style={{ width: 3, height: 16, background: COLORS.wintergreenLight, borderRadius: 2 }} />
      <span style={{ color: COLORS.mutedLight, fontSize: 11, fontFamily: "'DM Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>{children}</span>
    </div>
  );
}

function BiasWarning({ pct }) {
  const level = pct > 55 ? "high" : pct > 40 ? "med" : "low";
  const color = level === "high" ? COLORS.danger : level === "med" ? COLORS.amber : COLORS.wintergreenLight;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
      <span style={{ color, fontSize: 11, fontFamily: "'DM Mono', monospace" }}>{pct.toFixed(1)}% variation</span>
    </div>
  );
}

function ShapChart() {
  const max = 2.861;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      {shapValues.map((d, i) => {
        const pct = (d.value / max) * 100;
        const isTop = i === 0;
        return (
          <div key={d.feature} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 160, fontSize: 12, color: isTop ? COLORS.text : COLORS.mutedLight, fontFamily: "'DM Mono', monospace", flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.label}</div>
            <div style={{ flex: 1, height: 18, background: COLORS.darkBorder, borderRadius: 3, overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: isTop ? `linear-gradient(90deg, ${COLORS.wintergreenDim}, ${COLORS.wintergreenLight})` : COLORS.wintergreen, borderRadius: 3, transition: "width 0.8s ease", opacity: isTop ? 1 : 0.6 + i * -0.04 }} />
            </div>
            <div style={{ width: 50, fontSize: 11, color: COLORS.textDim, fontFamily: "'DM Mono', monospace", textAlign: "right" }}>{d.value.toFixed(3)}</div>
          </div>
        );
      })}
    </div>
  );
}

function FairnessTable({ filter }) {
  const filtered = filter === "all" ? fairnessData : fairnessData.filter(d => d.category === filter);
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, fontFamily: "'DM Mono', monospace" }}>
        <thead>
          <tr>
            {["Group", "MAE", "Mean Error", "Bias"].map(h => (
              <th key={h} style={{ color: COLORS.muted, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", padding: "8px 12px", borderBottom: `0.5px solid ${COLORS.darkBorder}`, textAlign: "left", fontWeight: 400 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((row, i) => {
            const isHigh = row.severity === "high";
            return (
              <tr key={i} style={{ background: isHigh ? "rgba(231,111,81,0.04)" : "transparent" }}>
                <td style={{ padding: "9px 12px", color: isHigh ? "#E9967A" : COLORS.mutedLight, borderBottom: `0.5px solid ${COLORS.darkBorder}` }}>{row.group}</td>
                <td style={{ padding: "9px 12px", color: COLORS.text, borderBottom: `0.5px solid ${COLORS.darkBorder}` }}>{row.mae.toFixed(1)}</td>
                <td style={{ padding: "9px 12px", color: isHigh ? "#E9967A" : COLORS.textDim, borderBottom: `0.5px solid ${COLORS.darkBorder}` }}>+{row.error.toFixed(1)}</td>
                <td style={{ padding: "9px 12px", borderBottom: `0.5px solid ${COLORS.darkBorder}` }}>
                  {isHigh && <Tag variant="warning">⚠ Underpredicts</Tag>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function AURAView() {
  const navigate = useNavigate();
  const [fairFilter, setFairFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("overview");

  const sections = ["overview", "explainability", "fairness", "coverage"];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.dark, color: COLORS.text, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ borderBottom: `0.5px solid ${COLORS.darkBorder}`, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56, position: "sticky", top: 0, background: COLORS.dark, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <NavDropdown currentPage="/models/aura" />
          <div style={{ width: 1, height: 16, background: COLORS.darkBorder }} />
          <button onClick={() => navigate("/models")} style={{ background: "none", border: "none", color: COLORS.muted, cursor: "pointer", fontSize: 12, fontFamily: "'DM Mono', monospace", display: "flex", alignItems: "center", gap: 6, padding: 0 }}>
            ← Models
          </button>
          <div style={{ width: 1, height: 16, background: COLORS.darkBorder }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.wintergreenLight, boxShadow: `0 0 6px ${COLORS.wintergreenLight}` }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: COLORS.text, letterSpacing: "0.05em" }}>AURA</span>
            <Tag variant="active">Active</Tag>
          </div>
        </div>
        <a href="https://github.com/liamguest/AURA" target="_blank" rel="noreferrer" style={{ color: COLORS.muted, fontSize: 11, fontFamily: "'DM Mono', monospace", textDecoration: "none", letterSpacing: "0.06em" }}>
          GitHub ↗
        </a>
      </div>

      {/* Nav */}
      <div style={{ borderBottom: `0.5px solid ${COLORS.darkBorder}`, padding: "0 32px", display: "flex", gap: 0 }}>
        {sections.map(s => (
          <button key={s} onClick={() => setActiveSection(s)} style={{ background: "none", border: "none", borderBottom: activeSection === s ? `2px solid ${COLORS.wintergreenLight}` : "2px solid transparent", color: activeSection === s ? COLORS.wintergreenLight : COLORS.muted, cursor: "pointer", fontSize: 12, fontFamily: "'DM Mono', monospace", padding: "14px 20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {s}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 32px" }}>

        {/* Overview */}
        {activeSection === "overview" && (
          <div>
            <div style={{ marginBottom: 36 }}>
              <h1 style={{ fontSize: 32, fontWeight: 700, color: COLORS.text, margin: "0 0 10px", letterSpacing: "-0.02em" }}>AI for Urban Resilience & Alerts</h1>
              <p style={{ color: COLORS.mutedLight, fontSize: 15, margin: 0, maxWidth: 620, lineHeight: 1.7 }}>
                Census-tract–level hurricane impact prediction across Gulf Coast communities. Integrates FEMA Individual Assistance claims, NOAA HURDAT2 storm tracks, and social vulnerability indicators to produce explainable risk models.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
              <StatCard label="Model R²" value="0.924" sub="Random Forest" />
              <StatCard label="MAE" value="265" sub="claims per tract" />
              <StatCard label="Gulf Coast Tracts" value="5,668" sub="census tracts" />
              <StatCard label="Storms Modeled" value="14" sub="2005 – 2022" />
            </div>

            {/* Model details */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 40 }}>
              <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
                <SectionLabel>Model Architecture</SectionLabel>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[["Algorithm", "Random Forest Regressor"], ["Estimators", "200 trees"], ["Target", "FEMA claims (log1p)"], ["Train/Test", "4,534 / 1,134 tracts"], ["R² Test", "0.9244"], ["R² Full", "0.9805"]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `0.5px solid ${COLORS.darkBorder}`, paddingBottom: 8 }}>
                      <span style={{ color: COLORS.muted, fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{k}</span>
                      <span style={{ color: COLORS.text, fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
                <SectionLabel>Data Sources</SectionLabel>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[["FEMA IA Claims", "Individual Assistance housing"], ["NOAA HURDAT2", "Storm track intersections"], ["Census TIGER", "Tract shapefiles"], ["Social Vulnerability", "CDC/FEMA SVI indicators"], ["NRI", "National Risk Index (pending)"], ["Coverage", "AL, FL, LA, MS, TX"]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `0.5px solid ${COLORS.darkBorder}`, paddingBottom: 8 }}>
                      <span style={{ color: COLORS.muted, fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{k}</span>
                      <span style={{ color: COLORS.textDim, fontSize: 12 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Storm coverage */}
            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
              <SectionLabel>Storm Shortlist</SectionLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {storms.map(s => (
                  <div key={s.name} style={{ background: COLORS.darkBorder, borderRadius: 6, padding: "6px 12px", display: "flex", flexDirection: "column", gap: 2, minWidth: 80 }}>
                    <span style={{ color: COLORS.text, fontSize: 12, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{s.name}</span>
                    <span style={{ color: COLORS.muted, fontSize: 10 }}>{s.year} · {s.state}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Explainability */}
        {activeSection === "explainability" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: "0 0 10px" }}>SHAP Feature Importance</h2>
              <p style={{ color: COLORS.mutedLight, fontSize: 14, margin: 0, lineHeight: 1.7, maxWidth: 620 }}>
                SHAP TreeExplainer identifies which features drive predictions. Historical claims average dominates at 2.86 — over 24× more influential than any demographic indicator, suggesting path dependency in disaster impact.
              </p>
            </div>

            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "28px 28px 24px" }}>
              <SectionLabel>Mean |SHAP| Value — 1,134 test tracts</SectionLabel>
              <ShapChart />
            </div>

            <div style={{ marginTop: 20, background: `rgba(82,183,136,0.06)`, border: `0.5px solid rgba(82,183,136,0.2)`, borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ color: COLORS.wintergreenLight, fontSize: 12, fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>KEY FINDING</div>
              <p style={{ color: COLORS.text, fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                <strong style={{ color: COLORS.wintergreenLight }}>fema_claims_mean</strong> has a mean |SHAP| of 2.861 — the strongest predictor by a wide margin. This indicates that communities historically impacted by FEMA-declared disasters are persistently at risk, independently of current demographic or physical vulnerability indicators.
              </p>
            </div>

            <div style={{ marginTop: 24, background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
              <SectionLabel>Top Feature Impact Breakdown</SectionLabel>
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={shapValues.slice(0, 5)} layout="vertical" barCategoryGap="25%">
                    <XAxis type="number" tick={{ fill: COLORS.muted, fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="label" tick={{ fill: COLORS.mutedLight, fontSize: 11, fontFamily: "DM Mono" }} width={145} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 6, fontSize: 12, fontFamily: "DM Mono", color: COLORS.text }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="value" radius={[0, 3, 3, 0]}>
                      {shapValues.slice(0, 5).map((_, i) => <Cell key={i} fill={i === 0 ? COLORS.wintergreenLight : COLORS.wintergreen} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Fairness */}
        {activeSection === "fairness" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: "0 0 10px" }}>Fairness Diagnostics</h2>
              <p style={{ color: COLORS.mutedLight, fontSize: 14, margin: 0, lineHeight: 1.7, maxWidth: 620 }}>
                Systematic underprediction detected in vulnerable communities. Tracts with high Black population percentages experience mean errors 2.1× higher than low-Black tracts. Low-income communities face 1.5× higher prediction errors.
              </p>
            </div>

            {/* Bias summary cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
              {[
                { attr: "Black pop %", variation: 63.8, maxError: 65.9 },
                { attr: "Poverty rate", variation: 60.1, maxError: 67.6 },
                { attr: "Income level", variation: 43.3, maxError: 70.5 },
              ].map(b => (
                <div key={b.attr} style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "14px 16px" }}>
                  <div style={{ color: COLORS.mutedLight, fontSize: 12, marginBottom: 10 }}>{b.attr}</div>
                  <BiasWarning pct={b.variation} />
                  <div style={{ color: COLORS.textDim, fontSize: 11, marginTop: 6 }}>Max error: +{b.maxError} claims</div>
                </div>
              ))}
            </div>

            {/* Filter */}
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {["all", "race", "income", "poverty"].map(f => (
                <button key={f} onClick={() => setFairFilter(f)} style={{ background: fairFilter === f ? COLORS.wintergreenDim : "none", border: `0.5px solid ${fairFilter === f ? COLORS.wintergreen : COLORS.darkBorder}`, color: fairFilter === f ? COLORS.wintergreenLight : COLORS.muted, borderRadius: 4, padding: "4px 12px", fontSize: 11, fontFamily: "'DM Mono', monospace", cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  {f}
                </button>
              ))}
            </div>

            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, overflow: "hidden" }}>
              <FairnessTable filter={fairFilter} />
            </div>

            <div style={{ marginTop: 20, background: `rgba(231,111,81,0.06)`, border: `0.5px solid rgba(231,111,81,0.2)`, borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ color: "#E9967A", fontSize: 12, fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>EQUITY NOTE</div>
              <p style={{ color: COLORS.text, fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                These disparities suggest the model may underestimate disaster burden in historically marginalized communities. Potential implications for equitable resource allocation when used to inform emergency response planning.
              </p>
            </div>

            <div style={{ marginTop: 24, background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
              <SectionLabel>Vulnerability Typology Radar — Cluster A vs B</SectionLabel>
              <div style={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke={COLORS.darkBorder} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: COLORS.muted, fontSize: 11, fontFamily: "DM Mono" }} />
                    <Radar name="High vulnerability" dataKey="A" stroke={COLORS.danger} fill={COLORS.danger} fillOpacity={0.15} strokeWidth={1.5} />
                    <Radar name="Low vulnerability" dataKey="B" stroke={COLORS.wintergreenLight} fill={COLORS.wintergreenLight} fillOpacity={0.1} strokeWidth={1.5} />
                    <Tooltip contentStyle={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 6, fontSize: 11, fontFamily: "DM Mono", color: COLORS.text }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS.danger }} /><span style={{ fontSize: 11, color: COLORS.mutedLight, fontFamily: "'DM Mono', monospace" }}>High vulnerability cluster</span></div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS.wintergreenLight }} /><span style={{ fontSize: 11, color: COLORS.mutedLight, fontFamily: "'DM Mono', monospace" }}>Low vulnerability cluster</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Coverage */}
        {activeSection === "coverage" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: "0 0 10px" }}>Data Coverage</h2>
              <p style={{ color: COLORS.mutedLight, fontSize: 14, margin: 0, lineHeight: 1.7, maxWidth: 620 }}>
                Tract-level coverage across five Gulf Coast states. Each tract is tagged with a coverage label indicating which data feeds are present.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              {[["Alabama", "01", 1181], ["Florida", "12", 4932], ["Louisiana", "22", 1204], ["Mississippi", "28", 664], ["Texas", "48", 5265]].map(([state, fips, tracts]) => (
                <div key={state} style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 8, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: COLORS.text, fontSize: 14, fontWeight: 600 }}>{state}</div>
                    <div style={{ color: COLORS.muted, fontSize: 11, fontFamily: "'DM Mono', monospace", marginTop: 2 }}>FIPS {fips}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: COLORS.wintergreenLight, fontSize: 18, fontFamily: "'DM Mono', monospace", fontWeight: 600 }}>{tracts.toLocaleString()}</div>
                    <div style={{ color: COLORS.muted, fontSize: 11 }}>tracts</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
              <SectionLabel>Coverage Label Distribution</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
                {[
                  { label: "FEMA only", pct: 52, count: "2,947", color: COLORS.wintergreenLight },
                  { label: "Both FEMA + NOAA", pct: 28, count: "1,587", color: COLORS.amber },
                  { label: "No coverage", pct: 13, count: "737", color: COLORS.muted },
                  { label: "NOAA only", pct: 7, count: "397", color: COLORS.danger },
                ].map(row => (
                  <div key={row.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ color: COLORS.mutedLight, fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{row.label}</span>
                      <span style={{ color: COLORS.textDim, fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{row.count} tracts</span>
                    </div>
                    <div style={{ height: 6, background: COLORS.darkBorder, borderRadius: 3 }}>
                      <div style={{ width: `${row.pct}%`, height: "100%", background: row.color, borderRadius: 3, opacity: 0.8 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 16, background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "22px 24px" }}>
              <SectionLabel>Pipeline Status</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { step: "FEMA IA data fetch", status: "complete", note: "fetch_fema_ia.py" },
                  { step: "Tract-level feature build", status: "complete", note: "build_tract_storm.py" },
                  { step: "Model training", status: "complete", note: "Random Forest, KNN, DT, Bagging" },
                  { step: "SHAP explainability", status: "complete", note: "1,134 test tracts" },
                  { step: "Fairness diagnostics", status: "complete", note: "6 demographic dimensions" },
                  { step: "NOAA hazard feed", status: "pending", note: "Awaiting data drop" },
                  { step: "FEMA NRI comparison", status: "pending", note: "SSL cert issue on auto-download" },
                ].map(row => (
                  <div key={row.step} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: `0.5px solid ${COLORS.darkBorder}` }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: row.status === "complete" ? COLORS.wintergreenLight : COLORS.muted, flexShrink: 0 }} />
                    <span style={{ color: row.status === "complete" ? COLORS.text : COLORS.muted, fontSize: 13, flex: 1 }}>{row.step}</span>
                    <span style={{ color: COLORS.textDim, fontSize: 11, fontFamily: "'DM Mono', monospace" }}>{row.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GalleryView() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", background: COLORS.dark, color: COLORS.text, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ borderBottom: `0.5px solid ${COLORS.darkBorder}`, padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: COLORS.wintergreenDim, border: `0.5px solid ${COLORS.wintergreen}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.wintergreenLight }} />
          </div>
          <NavDropdown currentPage="/models" />
          <span style={{ color: COLORS.darkBorder, fontSize: 14 }}>/</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: COLORS.muted }}>models</span>
        </div>
        <a href="https://liamguest.com" target="_blank" rel="noreferrer" style={{ color: COLORS.muted, fontSize: 11, fontFamily: "'DM Mono', monospace", textDecoration: "none", letterSpacing: "0.06em" }}>
          liamguest.com ↗
        </a>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "72px 48px" }}>

        {/* Hero */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, width: 32, background: COLORS.wintergreen }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.14em", textTransform: "uppercase" }}>Prediction Models</span>
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 700, color: COLORS.text, margin: "0 0 18px", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Models that<br />
            <span style={{ color: COLORS.wintergreenLight }}>ship real work.</span>
          </h1>
          <p style={{ color: COLORS.mutedLight, fontSize: 16, margin: 0, maxWidth: 500, lineHeight: 1.7 }}>
            Research-grade prediction models built for real-world applications — from disaster response planning to market forecasting.
          </p>
        </div>

        {/* Model cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {models.map(model => (
            <div key={model.id} onClick={() => navigate(`/models/${model.id}`)} style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 12, padding: "28px 32px", cursor: "pointer", transition: "border-color 0.2s", position: "relative", overflow: "hidden" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.wintergreen}
              onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.darkBorder}>

              {/* Subtle accent */}
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: COLORS.wintergreenLight, borderRadius: "12px 0 0 12px" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                    <h2 style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 700, color: COLORS.text, margin: 0, letterSpacing: "0.04em" }}>{model.name}</h2>
                    <Tag variant="active">{model.status}</Tag>
                  </div>
                  <p style={{ color: COLORS.mutedLight, fontSize: 13, margin: 0 }}>{model.tagline}</p>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 18, marginTop: 4 }}>→</div>
              </div>

              <p style={{ color: COLORS.textDim, fontSize: 14, margin: "0 0 20px", lineHeight: 1.6, maxWidth: 560 }}>{model.description}</p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {model.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
                <div style={{ display: "flex", gap: 24 }}>
                  {Object.entries(model.stats).map(([k, v]) => (
                    <div key={k} style={{ textAlign: "right" }}>
                      <div style={{ color: COLORS.wintergreenLight, fontFamily: "'DM Mono', monospace", fontSize: 16, fontWeight: 600 }}>{v}</div>
                      <div style={{ color: COLORS.muted, fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Coming soon placeholder */}
          <div style={{ background: "transparent", border: `0.5px dashed ${COLORS.darkBorder}`, borderRadius: 12, padding: "28px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ color: COLORS.muted, fontSize: 14, fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>Next model</div>
              <div style={{ color: COLORS.textDim, fontSize: 13 }}>In development — Kalshi market prediction pipeline</div>
            </div>
            <Tag>Coming soon</Tag>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/models" element={<GalleryView />} />
      <Route path="/models/aura" element={<AURAView />} />
    </Routes>
  );
}
