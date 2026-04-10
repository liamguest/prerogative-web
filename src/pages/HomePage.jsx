import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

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

function Tag({ children, variant = "default" }) {
  const styles = {
    default: { background: COLORS.darkBorder, color: COLORS.mutedLight, border: `0.5px solid ${COLORS.darkBorder}` },
    active: { background: "rgba(82,183,136,0.12)", color: COLORS.wintergreenLight, border: `0.5px solid rgba(82,183,136,0.3)` },
  };
  return (
    <span style={{ ...styles[variant], fontSize: 11, fontFamily: "'DM Mono', monospace", padding: "2px 8px", borderRadius: 4, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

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
              style={{ display: "block", width: "100%", textAlign: "left", background: currentPage === path ? `rgba(82,183,136,0.08)` : "none", border: "none", color: currentPage === path ? COLORS.wintergreenLight : COLORS.mutedLight, fontFamily: "'DM Mono', monospace", fontSize: 13, padding: "10px 16px", cursor: "pointer", letterSpacing: "0.04em" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  const aura = {
    name: "AURA",
    tagline: "AI for Urban Resilience & Alerts",
    status: "active",
    stats: { r2: "0.924", mae: "265", tracts: "5,668", storms: "14" },
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.dark, color: COLORS.text, fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{ borderBottom: `0.5px solid ${COLORS.darkBorder}`, padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: COLORS.wintergreenDim, border: `0.5px solid ${COLORS.wintergreen}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.wintergreenLight }} />
          </div>
          <NavDropdown currentPage="/" />
          <span style={{ color: COLORS.darkBorder, fontSize: 14 }}>/</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: COLORS.muted }}>home</span>
        </div>
        <a href="https://liamguest.com" target="_blank" rel="noreferrer" style={{ color: COLORS.muted, fontSize: 11, fontFamily: "'DM Mono', monospace", textDecoration: "none", letterSpacing: "0.06em" }}>
          liamguest.com ↗
        </a>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px 64px" }}>

        {/* Hero */}
        <div style={{ marginBottom: 80 }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 24 }}>
            Prediction Platform
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 700, color: COLORS.text, margin: "0 0 20px", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Data models built for<br />
            <span style={{ color: COLORS.wintergreenLight }}>decisions that matter.</span>
          </h1>
          <p style={{ color: COLORS.mutedLight, fontSize: 16, margin: "0 0 36px", maxWidth: 520, lineHeight: 1.7 }}>
            Prerogative AI builds research-grade machine learning models for real-world applications — starting with disaster risk, expanding to market forecasting.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => navigate("/models")}
              style={{ background: COLORS.wintergreen, color: COLORS.frost, border: "none", borderRadius: 6, padding: "10px 22px", fontSize: 13, fontFamily: "'DM Mono', monospace", cursor: "pointer", letterSpacing: "0.04em" }}
            >
              View models →
            </button>
            <a
              href="https://liamguest.com"
              target="_blank"
              rel="noreferrer"
              style={{ background: "none", color: COLORS.mutedLight, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 6, padding: "10px 22px", fontSize: 13, fontFamily: "'DM Mono', monospace", textDecoration: "none", letterSpacing: "0.04em" }}
            >
              liamguest.com ↗
            </a>
          </div>
        </div>

        {/* About */}
        <div style={{ marginBottom: 80 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            {/* Left */}
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>About</div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, margin: "0 0 16px", lineHeight: 1.3 }}>Built by a data scientist who ships.</h2>
              <p style={{ color: COLORS.mutedLight, fontSize: 14, margin: 0, lineHeight: 1.8 }}>
                Prerogative AI is an independent prediction platform founded by Liam Guest — a biostatistician and data scientist based in Chicago. The work sits at the intersection of machine learning, geospatial analysis, and public impact. Every model here started as a real problem worth solving.
              </p>
            </div>
            {/* Right */}
            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 10, padding: "20px 24px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  "Hurricane impact prediction",
                  "Census-tract risk modeling",
                  "Explainable AI outputs",
                  "Market forecasting (roadmap)",
                ].map(item => (
                  <div key={item} style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: COLORS.mutedLight }}>
                    <span style={{ color: COLORS.wintergreenLight, marginRight: 10 }}>→</span>{item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Models preview */}
        <div style={{ marginBottom: 80 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ height: 1, width: 32, background: COLORS.wintergreen }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.14em", textTransform: "uppercase" }}>What we build</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* AURA preview card — non-clickable */}
            <div style={{ background: COLORS.darkCard, border: `0.5px solid ${COLORS.darkBorder}`, borderRadius: 12, padding: "28px 32px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: COLORS.wintergreenLight, borderRadius: "12px 0 0 12px" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                    <h2 style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 700, color: COLORS.text, margin: 0, letterSpacing: "0.04em" }}>{aura.name}</h2>
                    <Tag variant="active">{aura.status}</Tag>
                  </div>
                  <p style={{ color: COLORS.mutedLight, fontSize: 13, margin: 0 }}>{aura.tagline}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 24, marginTop: 8 }}>
                {Object.entries(aura.stats).map(([k, v]) => (
                  <div key={k}>
                    <div style={{ color: COLORS.wintergreenLight, fontFamily: "'DM Mono', monospace", fontSize: 16, fontWeight: 600 }}>{v}</div>
                    <div style={{ color: COLORS.muted, fontSize: 10, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 2 }}>{k}</div>
                  </div>
                ))}
              </div>
            </div>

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

        {/* Contact */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ height: 1, width: 32, background: COLORS.wintergreen }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.14em", textTransform: "uppercase" }}>Contact</span>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: "0 0 10px", letterSpacing: "-0.02em" }}>Get in Touch</h2>
          <p style={{ color: COLORS.mutedLight, fontSize: 14, margin: "0 0 28px", lineHeight: 1.7 }}>
            Interested in early access to AURA, a consulting engagement, or just want to connect?
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { icon: "✉", label: "liamguest71@gmail.com", href: "mailto:liamguest71@gmail.com" },
              { icon: "in", label: "linkedin.com/in/liam-guest-598a6b238", href: "https://linkedin.com/in/liam-guest-598a6b238" },
              { icon: "gh", label: "github.com/liamguest", href: "https://github.com/liamguest" },
            ].map(({ icon, label, href }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 14, textDecoration: "none", color: COLORS.mutedLight, padding: "12px 16px", borderRadius: 8, border: `0.5px solid ${COLORS.darkBorder}`, background: COLORS.darkCard, transition: "border-color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.wintergreen}
                onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.darkBorder}
              >
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.wintergreenLight, width: 22, textAlign: "center", letterSpacing: "0.04em" }}>{icon}</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: "0.02em" }}>{label}</span>
                <span style={{ marginLeft: "auto", color: COLORS.muted, fontSize: 12 }}>↗</span>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <div style={{ borderTop: `0.5px solid ${COLORS.darkBorder}`, padding: "20px 48px", textAlign: "center" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.muted, letterSpacing: "0.06em" }}>
          © 2026 Prerogative AI LLC · prerogativeai.com ·{" "}
          <a href="https://liamguest.com" target="_blank" rel="noreferrer" style={{ color: COLORS.muted, textDecoration: "none" }}>
            liamguest.com
          </a>
        </span>
      </div>

    </div>
  );
}
