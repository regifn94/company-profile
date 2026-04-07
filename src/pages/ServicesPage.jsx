import SectionWrapper from "../components/SectionWrapper";
import { useTheme } from "../context/ThemeContext";

const ServicesPage = ({ t }) => {
  const { surface, textMuted, border, gradText } = useTheme();

  const cardStyle = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1.5rem",
    transition: "border-color 0.3s, transform 0.2s",
  };

  return (
    <SectionWrapper>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>
            {t.services.title}
          </h2>
          <p style={{ color: textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            {t.services.sub}
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {t.services.items.map((s, i) => (
            <div
              key={i}
              className="service-card fade-up"
              style={{ ...cardStyle, animationDelay: `${i * 0.08}s` }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "0.75rem", ...gradText }}>
                {s.icon}
              </div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                {s.title}
              </h3>
              <p style={{ color: textMuted, fontSize: "0.9rem", lineHeight: 1.7 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ServicesPage;