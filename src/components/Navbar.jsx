import Logo from "./Logo";
import { useTheme } from "../context/ThemeContext";

const PAGES = ["home", "services", "portfolio", "about", "contact"];

const Navbar = ({ page, setPage }) => {
  const { dark, lang, toggleDark, toggleLang, textMuted, border, accent1, accent2 } = useTheme();

  const navLabels = {
    home:      lang === "id" ? "Beranda"   : "Home",
    services:  lang === "id" ? "Layanan"   : "Services",
    portfolio: lang === "id" ? "Portofolio": "Portfolio",
    about:     lang === "id" ? "Tentang"   : "About",
    contact:   lang === "id" ? "Kontak"    : "Contact",
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: dark ? "rgba(11,17,32,0.85)" : "rgba(248,250,252,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${border}`,
        padding: "0 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
      }}
    >
      {/* Brand */}
      <div
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={() => setPage("home")}
      >
        <Logo size={48} />
      </div>

      {/* Page links */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {PAGES.map((p) => (
          <span
            key={p}
            className="nav-link"
            style={{
              color: page === p ? accent1 : textMuted,
              background: page === p ? "rgba(56,189,248,0.1)" : "transparent",
            }}
            onClick={() => setPage(p)}
          >
            {navLabels[p]}
          </span>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          className="toggle-btn"
          onClick={toggleDark}
          style={{
            background: dark ? "rgba(56,189,248,0.12)" : "rgba(15,23,42,0.08)",
            color: dark ? accent1 : "#0F172A",
            border: `1px solid ${border}`,
          }}
        >
          {dark ? "☀ Light" : "☾ Dark"}
        </button>

        <button
          className="toggle-btn"
          onClick={toggleLang}
          style={{
            background: "rgba(245,158,11,0.1)",
            color: accent2,
            border: "1px solid rgba(245,158,11,0.2)",
          }}
        >
          {lang === "id" ? "EN" : "ID"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;