import SectionWrapper from "../components/SectionWrapper";
import { useTheme } from "../context/ThemeContext";

const AboutPage = ({ t }) => {
  const { surface, textMuted, border, accent1, accent2, accent3, gradText } = useTheme();

  const cardStyle = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1.5rem",
    transition: "border-color 0.3s, transform 0.2s",
  };

  return (
    <SectionWrapper>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>
            {t.about.title}
          </h2>
          <p style={{ color: textMuted, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            {t.about.sub}
          </p>
        </div>

        {/* Story cards */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "3rem" }}
        >
          <div className="fade-up" style={cardStyle}>
            <div
              style={{
                width: 40, height: 3,
                background: `linear-gradient(90deg, ${accent1}, ${accent3})`,
                borderRadius: 999, marginBottom: "1rem",
              }}
            />
            <p style={{ color: textMuted, lineHeight: 1.8, fontSize: "0.95rem" }}>{t.about.story}</p>
          </div>
          <div className="fade-up fade-up-2" style={cardStyle}>
            <div
              style={{
                width: 40, height: 3,
                background: `linear-gradient(90deg, ${accent3}, ${accent2})`,
                borderRadius: 999, marginBottom: "1rem",
              }}
            />
            <p style={{ color: textMuted, lineHeight: 1.8, fontSize: "0.95rem" }}>{t.about.story2}</p>
          </div>
        </div>

        {/* Values */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          {t.about.values.map((v, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                ...cardStyle,
                display: "flex", gap: "1rem", alignItems: "flex-start",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div style={{ fontSize: "1.4rem", ...gradText, flexShrink: 0 }}>{v.icon}</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: "0.3rem", fontSize: "0.95rem" }}>
                  {v.title}
                </div>
                <div style={{ color: textMuted, fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {v.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div>
          <h3
            style={{
              fontSize: "1.2rem", fontWeight: 600,
              marginBottom: "1.25rem", textAlign: "center",
              color: textMuted,
            }}
          >
            {t.about.teamLabel}
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
            {t.about.team.map((member, i) => (
              <div
                key={i}
                className="fade-up"
                style={{ ...cardStyle, textAlign: "center", animationDelay: `${i * 0.1}s` }}
              >
                <div
                  style={{
                    width: 56, height: 56, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${accent1}33, ${accent2}33)`,
                    border: `2px solid ${accent1}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 0.75rem",
                    fontSize: "1rem", fontWeight: 700, color: accent1,
                  }}
                >
                  {member.init}
                </div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 3 }}>
                  {member.name}
                </div>
                <div style={{ color: textMuted, fontSize: "0.78rem" }}>
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default AboutPage;