import { useState } from "react";
import SectionWrapper from "../components/SectionWrapper";
import { useTheme } from "../context/ThemeContext";

const ContactPage = ({ t }) => {
  const { surface, surfaceAlt, text, textMuted, border, accent1, gradText } = useTheme();
  const [sent, setSent] = useState(false);

  const cardStyle = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1.5rem",
    transition: "border-color 0.3s",
  };

  return (
    <SectionWrapper>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* Heading */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>
            {t.contact.title}
          </h2>
          <p style={{ color: textMuted, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            {t.contact.sub}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "2rem" }}>

          {/* Contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {t.contact.info.map((info, i) => (
              <div
                key={i}
                className="fade-up"
                style={{
                  ...cardStyle,
                  display: "flex", gap: "1rem", alignItems: "center",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div
                  style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(56,189,248,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.2rem", ...gradText, flexShrink: 0,
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "0.72rem", color: textMuted,
                      letterSpacing: "0.08em", fontWeight: 600,
                      textTransform: "uppercase", marginBottom: 3,
                    }}
                  >
                    {info.label}
                  </div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 500 }}>{info.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="fade-up fade-up-2" style={cardStyle}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
                <h3 style={{ fontWeight: 600, marginBottom: "0.5rem", ...gradText }}>
                  {t.contact.form.successTitle}
                </h3>
                <p style={{ color: textMuted, fontSize: "0.9rem" }}>
                  {t.contact.form.successSub}
                </p>
                <button
                  className="btn-primary"
                  style={{ marginTop: "1.5rem" }}
                  onClick={() => setSent(false)}
                >
                  {t.contact.form.sendAgain}
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input
                  type="text"
                  placeholder={t.contact.form.name}
                  style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }}
                />
                <input
                  type="email"
                  placeholder={t.contact.form.email}
                  style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }}
                />
                <textarea
                  rows={5}
                  placeholder={t.contact.form.message}
                  style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }}
                />
                <button
                  className="btn-primary"
                  onClick={() => setSent(true)}
                  style={{ alignSelf: "flex-start" }}
                >
                  {t.contact.form.send}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactPage;