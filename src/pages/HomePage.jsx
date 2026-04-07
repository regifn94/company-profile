import Logo from "../components/Logo";
import SectionWrapper from "../components/SectionWrapper";
import { useTheme } from "../context/ThemeContext";

const HomePage = ({ t, setPage }) => {
  const { text, textMuted, border, accent1, accent3, gradText } = useTheme();

  const cardStyle = {
    background: "transparent",
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1rem",
    transition: "border-color 0.3s",
    textAlign: "center",
  };

  return (
    <SectionWrapper style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      {/* Ambient glow blobs */}
      <div
        className="hero-glow"
        style={{ top: "10%", left: "20%", transform: "translate(-50%,-50%)" }}
      />
      <div
        className="hero-glow"
        style={{
          bottom: "20%", right: "10%",
          background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Logo */}
      <div className="fade-up" style={{ marginBottom: "1.5rem" }}>
        <Logo size={80} />
      </div>

      {/* Brand badge */}
      <div
        className="fade-up"
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(56,189,248,0.1)",
          border: "1px solid rgba(56,189,248,0.2)",
          borderRadius: 999, padding: "0.4rem 1rem",
          marginBottom: "1.5rem",
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent3, display: "inline-block" }} />
        <span style={{ fontSize: "0.8rem", color: accent1, fontWeight: 600, letterSpacing: "0.08em" }}>
          DAKSA PATRA TECH
        </span>
      </div>

      {/* Headline */}
      <h1
        className="fade-up-2"
        style={{
          fontSize: "clamp(2rem, 5vw, 3.8rem)",
          fontWeight: 700,
          lineHeight: 1.15,
          maxWidth: 700,
          marginBottom: "1.25rem",
          ...gradText,
        }}
      >
        {t.hero.tagline}
      </h1>

      {/* Sub headline */}
      <p
        className="fade-up-3"
        style={{
          fontSize: "clamp(1rem, 2vw, 1.15rem)",
          color: textMuted,
          maxWidth: 560,
          lineHeight: 1.75,
          marginBottom: "2.5rem",
        }}
      >
        {t.hero.sub}
      </p>

      {/* CTAs */}
      <div
        className="fade-up-3"
        style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: "5rem" }}
      >
        <button className="btn-primary" onClick={() => setPage("services")}>
          {t.hero.cta1}
        </button>
        <button
          className="btn-outline"
          style={{ color: text, border: `1px solid ${border}` }}
          onClick={() => setPage("contact")}
        >
          {t.hero.cta2}
        </button>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1rem",
          width: "100%",
          maxWidth: 700,
        }}
      >
        {t.stats.map((s, i) => (
          <div key={i} style={cardStyle}>
            <div className="stat-num" style={{ fontSize: "1.8rem", fontWeight: 600, ...gradText }}>
              {s.value}
            </div>
            <div style={{ fontSize: "0.72rem", color: textMuted, marginTop: 4, lineHeight: 1.4 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default HomePage;