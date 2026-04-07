import HexBg from "./HexBg";
import { useTheme } from "../context/ThemeContext";

/**
 * Shared wrapper for every page section.
 * Provides the full-viewport background, padding, overflow guard,
 * and the decorative HexBg pattern.
 */
const SectionWrapper = ({ children, style = {} }) => {
  const { dark, bg, text } = useTheme();

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "6rem 1.5rem 4rem",
        position: "relative",
        background: bg,
        color: text,
        transition: "background 0.4s, color 0.4s",
        overflow: "hidden",
        ...style,
      }}
    >
      <HexBg dark={dark} />
      {children}
    </section>
  );
};

export default SectionWrapper;