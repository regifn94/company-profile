import { createContext, useContext, useState } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("id");

  const accent1 = "#38BDF8";
  const accent2 = "#F59E0B";
  const accent3 = "#34D399";

  const theme = {
    dark,
    lang,
    toggleDark: () => setDark((d) => !d),
    toggleLang: () => setLang((l) => (l === "id" ? "en" : "id")),
    bg: dark ? "#0B1120" : "#F8FAFC",
    surface: dark ? "#111827" : "#FFFFFF",
    surfaceAlt: dark ? "#1a2435" : "#F1F5F9",
    text: dark ? "#F1F5F9" : "#0F172A",
    textMuted: dark ? "#94A3B8" : "#64748B",
    border: dark ? "rgba(56,189,248,0.15)" : "rgba(15,23,42,0.1)",
    accent1,
    accent2,
    accent3,
    gradText: {
      background: `linear-gradient(135deg, ${accent1}, ${accent3}, ${accent2})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}