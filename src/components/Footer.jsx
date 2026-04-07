import Logo from "./Logo";
import { useTheme } from "../context/ThemeContext";

const Footer = ({ footerText }) => {
  const { dark, textMuted, border } = useTheme();

  return (
    <footer
      style={{
        background: dark ? "#070E1B" : "#E2E8F0",
        borderTop: `1px solid ${border}`,
        padding: "1.5rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "0.5rem",
        }}
      >
        <Logo size={56} />
      </div>
      <p style={{ color: textMuted, fontSize: "0.78rem" }}>
        © {new Date().getFullYear()} Daksa Patra Tech. {footerText}.
      </p>
    </footer>
  );
};

export default Footer;