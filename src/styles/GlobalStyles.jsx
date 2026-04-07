const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body, #root {
      width: 100%;
      min-height: 100vh;
      margin: 0;
      padding: 0;
      overflow-x: hidden;
      font-family: 'Sora', 'DM Sans', sans-serif;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #38BDF8; border-radius: 999px; }

    .nav-link {
      cursor: pointer;
      padding: 0.4rem 0.8rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.2s;
    }
    .nav-link:hover {
      background: rgba(56,189,248,0.12);
      color: #38BDF8;
    }

    .service-card:hover {
      border-color: #38BDF8 !important;
      transform: translateY(-4px);
    }
    .portfolio-card:hover {
      border-color: #F59E0B !important;
      transform: translateY(-3px);
    }

    .btn-primary {
      cursor: pointer;
      border: none;
      background: linear-gradient(135deg, #38BDF8, #34D399);
      color: #0B1120;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 0.75rem 1.8rem;
      border-radius: 999px;
      transition: all 0.25s;
      font-family: inherit;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(56,189,248,0.35);
    }

    .btn-outline {
      cursor: pointer;
      background: transparent;
      font-weight: 500;
      font-size: 0.9rem;
      padding: 0.75rem 1.8rem;
      border-radius: 999px;
      transition: all 0.25s;
      font-family: inherit;
    }
    .btn-outline:hover {
      transform: translateY(-2px);
    }

    .toggle-btn {
      cursor: pointer;
      border: none;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      padding: 0.4rem 1rem;
      border-radius: 999px;
      transition: all 0.25s;
    }

    input, textarea {
      font-family: inherit;
      font-size: 0.9rem;
      width: 100%;
      padding: 0.75rem 1rem;
      border-radius: 10px;
      outline: none;
      transition: border-color 0.25s;
      resize: vertical;
    }
    input:focus, textarea:focus {
      border-color: #38BDF8 !important;
    }

    .stat-num {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 500;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .fade-up   { animation: fadeUp 0.6s ease forwards; }
    .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
    .fade-up-3 { animation: fadeUp 0.6s 0.3s  ease both; }

    .hero-glow {
      position: absolute;
      width: 500px;
      height: 500px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%);
      pointer-events: none;
    }
  `}</style>
);

export default GlobalStyles;