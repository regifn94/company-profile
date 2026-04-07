import SectionWrapper from "../components/SectionWrapper";
import { useTheme } from "../context/ThemeContext";

const PortfolioPage = ({ t }) => {
  const { surface, textMuted, border, accent1, accent2, gradText } = useTheme();

  const cardStyle = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1.5rem",
    transition: "border-color 0.3s, transform 0.2s",
    position: "relative",
    overflow: "hidden",
  };

  return (
    <SectionWrapper>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>
            {t.portfolio.title}
          </h2>
          <p style={{ color: textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            {t.portfolio.sub}
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {t.portfolio.items.map((item, i) => (
            <div
              key={i}
              className="portfolio-card fade-up"
              style={{ ...cardStyle, animationDelay: `${i * 0.08}s` }}
            >
              {/* Top accent bar */}
              <div
                style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${accent1}, ${accent2})`,
                }}
              />

              {/* Tag */}
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(245,158,11,0.12)",
                  color: accent2,
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  padding: "0.25rem 0.75rem",
                  borderRadius: 999,
                  marginBottom: "1rem",
                  letterSpacing: "0.06em",
                }}
              >
                {item.tag}
              </div>

              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                {item.title}
              </h3>
              <p style={{ color: textMuted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                {item.desc}
              </p>

              {/* Tech badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {item.tech.map((tech, j) => (
                  <span
                    key={j}
                    style={{
                      fontSize: "0.72rem",
                      background: "rgba(56,189,248,0.1)",
                      color: accent1,
                      padding: "0.2rem 0.6rem",
                      borderRadius: 6,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default PortfolioPage;