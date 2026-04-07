import { useState } from "react";

import { ThemeProvider, useTheme } from "./context/ThemeContext";
import content from "./data/content";

import GlobalStyles from "./styles/GlobalStyles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage      from "./pages/HomePage";
import ServicesPage  from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import AboutPage     from "./pages/AboutPage";
import ContactPage   from "./pages/ContactPage";

function AppContent() {
  const [page, setPage] = useState("home");
  const { lang, bg, text } = useTheme();
  const t = content[lang];

  const pages = {
    home:      <HomePage      t={t} setPage={setPage} />,
    services:  <ServicesPage  t={t} />,
    portfolio: <PortfolioPage t={t} />,
    about:     <AboutPage     t={t} />,
    contact:   <ContactPage   t={t} />,
  };

  return (
    <div style={{ fontFamily: "'Sora', 'DM Sans', sans-serif", background: bg, minHeight: "100vh", width: "100%", color: text, overflowX: "hidden" }}>
      <GlobalStyles />
      <Navbar page={page} setPage={setPage} />
      {pages[page]}
      <Footer footerText={t.footer} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}