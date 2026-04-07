import { useState, useEffect, useRef } from "react";

const content = {
  id: {
    nav: { home: "Beranda", services: "Layanan", portfolio: "Portofolio", about: "Tentang", contact: "Kontak" },
    hero: {
      tagline: "Inovasi Teknologi untuk Masa Depan",
      sub: "Kami membangun solusi digital yang cerdas, skalabel, dan berdampak nyata bagi bisnis Anda.",
      cta1: "Lihat Layanan",
      cta2: "Hubungi Kami",
    },
    stats: [
      { value: "120+", label: "Proyek Selesai" },
      { value: "8+", label: "Tahun Pengalaman" },
      { value: "50+", label: "Klien Puas" },
      { value: "15", label: "Tenaga Ahli" },
    ],
    services: {
      title: "Layanan Kami",
      sub: "Solusi teknologi end-to-end yang dirancang untuk kebutuhan bisnis modern",
      items: [
        { icon: "◈", title: "Pengembangan Web", desc: "Aplikasi web modern dengan performa tinggi menggunakan teknologi terkini seperti React, Next.js, dan Node.js." },
        { icon: "◉", title: "Aplikasi Mobile", desc: "Solusi mobile cross-platform iOS & Android yang intuitif dan bertenaga untuk menjangkau pengguna di mana saja." },
        { icon: "◍", title: "Cloud & DevOps", desc: "Infrastruktur cloud yang skalabel, aman, dan otomatis dengan CI/CD pipeline untuk percepatan deployment." },
        { icon: "◎", title: "Kecerdasan Buatan", desc: "Implementasi AI dan machine learning untuk otomasi proses bisnis, analitik prediktif, dan pengalaman pengguna cerdas." },
        { icon: "◌", title: "Konsultasi IT", desc: "Konsultasi strategis untuk transformasi digital, arsitektur sistem, dan optimasi proses teknologi bisnis Anda." },
        { icon: "◑", title: "Keamanan Siber", desc: "Perlindungan menyeluruh dari audit keamanan, penetration testing, hingga implementasi protokol keamanan enterprise." },
      ],
    },
    portfolio: {
      title: "Portofolio",
      sub: "Proyek-proyek pilihan yang mencerminkan kemampuan dan dedikasi kami",
      items: [
        { tag: "E-Commerce", title: "Platform Retail Digital", desc: "Sistem e-commerce skala enterprise dengan 200k+ transaksi/bulan.", tech: ["React", "Node.js", "PostgreSQL"] },
        { tag: "FinTech", title: "Aplikasi Manajemen Keuangan", desc: "Solusi fintech untuk 30.000+ pengguna aktif dengan fitur analitik real-time.", tech: ["Flutter", "Django", "AWS"] },
        { tag: "Kesehatan", title: "Sistem Telemedicine", desc: "Platform konsultasi kesehatan digital yang menghubungkan dokter dan pasien.", tech: ["React Native", "FastAPI", "GCP"] },
        { tag: "Logistik", title: "Manajemen Armada Cerdas", desc: "Sistem tracking dan optimasi rute armada berbasis AI untuk efisiensi operasional.", tech: ["Vue.js", "Python", "MongoDB"] },
        { tag: "Edukasi", title: "Platform Learning Management", desc: "LMS interaktif dengan fitur gamifikasi untuk 10k+ pelajar aktif.", tech: ["Next.js", "Rails", "Redis"] },
        { tag: "SaaS", title: "Business Intelligence Dashboard", desc: "Dashboard analitik bisnis real-time dengan visualisasi data dinamis.", tech: ["React", "Go", "ClickHouse"] },
      ],
    },
    about: {
      title: "Tentang Kami",
      sub: "Lebih dari sekadar penyedia teknologi — kami adalah mitra pertumbuhan digital Anda",
      story: "Daksa Patra Tech berdiri dengan visi menjadi katalis transformasi digital di Indonesia. Berakar dari semangat inovasi dan keahlian mendalam, kami menggabungkan teknologi mutakhir dengan pemahaman konteks lokal untuk menghadirkan solusi yang benar-benar berdampak.",
      story2: "Setiap proyek adalah perjalanan kolaborasi — mulai dari ideasi hingga deployment, kami berjalan bersama klien untuk memastikan setiap solusi menjawab tantangan nyata bisnis.",
      values: [
        { icon: "◈", title: "Inovasi Berkelanjutan", desc: "Selalu berada di garis terdepan teknologi." },
        { icon: "◉", title: "Integritas Penuh", desc: "Transparansi dan kejujuran dalam setiap langkah." },
        { icon: "◎", title: "Dampak Nyata", desc: "Solusi yang terukur dan menghasilkan nilai bisnis." },
        { icon: "◑", title: "Kolaborasi Sejati", desc: "Mitra terpercaya, bukan sekadar vendor." },
      ],
      team: [
        { name: "Arjuna Prakasa", role: "CEO & Founder", init: "AP" },
        { name: "Sinta Dewi", role: "CTO", init: "SD" },
        { name: "Bagas Wicaksono", role: "Lead Engineer", init: "BW" },
        { name: "Nadia Putri", role: "Head of Design", init: "NP" },
      ],
    },
    contact: {
      title: "Hubungi Kami",
      sub: "Siap memulai proyek bersama? Mari diskusikan ide Anda",
      info: [
        { icon: "◈", label: "Email", value: "hello@daksapatratech.id" },
        { icon: "◉", label: "Telepon", value: "+62 21 5555 8888" },
        { icon: "◎", label: "Alamat", value: "Jl. Sudirman Kav. 52, Jakarta Selatan 12190" },
      ],
      form: { name: "Nama Lengkap", email: "Alamat Email", message: "Ceritakan proyek Anda...", send: "Kirim Pesan" },
    },
    footer: "Hak cipta dilindungi",
  },
  en: {
    nav: { home: "Home", services: "Services", portfolio: "Portfolio", about: "About", contact: "Contact" },
    hero: {
      tagline: "Technology Innovation for the Future",
      sub: "We build smart, scalable, and impactful digital solutions that accelerate your business growth.",
      cta1: "Our Services",
      cta2: "Get in Touch",
    },
    stats: [
      { value: "120+", label: "Projects Delivered" },
      { value: "8+", label: "Years Experience" },
      { value: "50+", label: "Happy Clients" },
      { value: "15", label: "Expert Engineers" },
    ],
    services: {
      title: "Our Services",
      sub: "End-to-end technology solutions designed for modern business needs",
      items: [
        { icon: "◈", title: "Web Development", desc: "High-performance modern web apps using cutting-edge technology like React, Next.js, and Node.js." },
        { icon: "◉", title: "Mobile Applications", desc: "Intuitive cross-platform iOS & Android mobile solutions to reach your users anywhere." },
        { icon: "◍", title: "Cloud & DevOps", desc: "Scalable, secure, automated cloud infrastructure with CI/CD pipelines for rapid deployment." },
        { icon: "◎", title: "Artificial Intelligence", desc: "AI and machine learning implementation for process automation, predictive analytics, and smart UX." },
        { icon: "◌", title: "IT Consulting", desc: "Strategic consulting for digital transformation, system architecture, and technology process optimization." },
        { icon: "◑", title: "Cyber Security", desc: "Comprehensive protection from security audits, penetration testing to enterprise security protocol implementation." },
      ],
    },
    portfolio: {
      title: "Portfolio",
      sub: "Selected projects reflecting our capabilities and dedication",
      items: [
        { tag: "E-Commerce", title: "Digital Retail Platform", desc: "Enterprise-scale e-commerce system handling 200k+ monthly transactions.", tech: ["React", "Node.js", "PostgreSQL"] },
        { tag: "FinTech", title: "Financial Management App", desc: "Fintech solution for 30,000+ active users with real-time analytics features.", tech: ["Flutter", "Django", "AWS"] },
        { tag: "Healthcare", title: "Telemedicine System", desc: "Digital health consultation platform connecting doctors and patients seamlessly.", tech: ["React Native", "FastAPI", "GCP"] },
        { tag: "Logistics", title: "Smart Fleet Management", desc: "AI-based fleet tracking and route optimization system for operational efficiency.", tech: ["Vue.js", "Python", "MongoDB"] },
        { tag: "Education", title: "Learning Management Platform", desc: "Interactive LMS with gamification features for 10k+ active learners.", tech: ["Next.js", "Rails", "Redis"] },
        { tag: "SaaS", title: "Business Intelligence Dashboard", desc: "Real-time business analytics dashboard with dynamic data visualization.", tech: ["React", "Go", "ClickHouse"] },
      ],
    },
    about: {
      title: "About Us",
      sub: "More than a technology provider — we are your digital growth partner",
      story: "Daksa Patra Tech was founded with the vision of becoming a catalyst for digital transformation in Indonesia. Rooted in a spirit of innovation and deep expertise, we combine cutting-edge technology with local context understanding to deliver solutions that truly make an impact.",
      story2: "Every project is a collaborative journey — from ideation to deployment, we walk alongside our clients to ensure every solution addresses real business challenges.",
      values: [
        { icon: "◈", title: "Continuous Innovation", desc: "Always at the forefront of technology." },
        { icon: "◉", title: "Full Integrity", desc: "Transparency and honesty in every step." },
        { icon: "◎", title: "Real Impact", desc: "Measurable solutions that create business value." },
        { icon: "◑", title: "True Collaboration", desc: "A trusted partner, not just a vendor." },
      ],
      team: [
        { name: "Arjuna Prakasa", role: "CEO & Founder", init: "AP" },
        { name: "Sinta Dewi", role: "CTO", init: "SD" },
        { name: "Bagas Wicaksono", role: "Lead Engineer", init: "BW" },
        { name: "Nadia Putri", role: "Head of Design", init: "NP" },
      ],
    },
    contact: {
      title: "Contact Us",
      sub: "Ready to start a project together? Let's discuss your idea",
      info: [
        { icon: "◈", label: "Email", value: "hello@daksapatratech.id" },
        { icon: "◉", label: "Phone", value: "+62 21 5555 8888" },
        { icon: "◎", label: "Address", value: "Jl. Sudirman Kav. 52, South Jakarta 12190" },
      ],
      form: { name: "Full Name", email: "Email Address", message: "Tell us about your project...", send: "Send Message" },
    },
    footer: "All rights reserved",
  },
};

const Logo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="url(#hexGrad)" opacity="0.15" />
    <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="none" stroke="url(#hexGrad)" strokeWidth="2" />
    <defs>
      <linearGradient id="hexGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="pathGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#34D399" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <path d="M35 40 L55 40 L55 32 L70 48 L55 64 L55 56 L35 56 Z" fill="url(#pathGrad)" opacity="0.9" />
    <circle cx="33" cy="40" r="3" fill="#38BDF8" />
    <circle cx="33" cy="56" r="3" fill="#F59E0B" />
    <circle cx="72" cy="48" r="3" fill="#34D399" />
  </svg>
);

const HexBg = ({ dark }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: dark ? 0.04 : 0.03 }} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="hex" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
        <polygon points="30,2 58,17 58,47 30,62 2,47 2,17" fill="none" stroke="#38BDF8" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hex)" />
  </svg>
);

export default function DaksaPatraTech() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const t = content[lang];
  const pages = ["home", "services", "portfolio", "about", "contact"];

  const bg = dark ? "#0B1120" : "#F8FAFC";
  const surface = dark ? "#111827" : "#FFFFFF";
  const surfaceAlt = dark ? "#1a2435" : "#F1F5F9";
  const text = dark ? "#F1F5F9" : "#0F172A";
  const textMuted = dark ? "#94A3B8" : "#64748B";
  const border = dark ? "rgba(56,189,248,0.15)" : "rgba(15,23,42,0.1)";
  const accent1 = "#38BDF8";
  const accent2 = "#F59E0B";
  const accent3 = "#34D399";

  const navLabels = { home: t.nav.home, services: t.nav.services, portfolio: t.nav.portfolio, about: t.nav.about, contact: t.nav.contact };

  const sectionStyle = {
    minHeight: "100vh",
    padding: "6rem 1.5rem 4rem",
    position: "relative",
    background: bg,
    color: text,
    transition: "background 0.4s, color 0.4s",
  };

  const cardStyle = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 16,
    padding: "1.5rem",
    transition: "border-color 0.3s, transform 0.2s",
  };

  const gradText = {
    background: `linear-gradient(135deg, ${accent1}, ${accent3}, ${accent2})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  return (
    <div style={{ fontFamily: "'Sora', 'DM Sans', sans-serif", background: bg, minHeight: "100vh", color: text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #38BDF8; border-radius: 999px; }
        .nav-link { cursor: pointer; padding: 0.4rem 0.8rem; border-radius: 8px; font-size: 0.9rem; font-weight: 500; transition: all 0.2s; }
        .nav-link:hover { background: rgba(56,189,248,0.12); color: #38BDF8; }
        .service-card:hover { border-color: #38BDF8 !important; transform: translateY(-4px); }
        .portfolio-card:hover { border-color: #F59E0B !important; transform: translateY(-3px); }
        .btn-primary { cursor: pointer; border: none; background: linear-gradient(135deg, #38BDF8, #34D399); color: #0B1120; font-weight: 600; font-size: 0.9rem; padding: 0.75rem 1.8rem; border-radius: 999px; transition: all 0.25s; font-family: inherit; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(56,189,248,0.35); }
        .btn-outline { cursor: pointer; background: transparent; font-weight: 500; font-size: 0.9rem; padding: 0.75rem 1.8rem; border-radius: 999px; transition: all 0.25s; font-family: inherit; }
        .btn-outline:hover { transform: translateY(-2px); }
        .toggle-btn { cursor: pointer; border: none; font-family: inherit; font-size: 0.8rem; font-weight: 600; padding: 0.4rem 1rem; border-radius: 999px; transition: all 0.25s; }
        input, textarea { font-family: inherit; font-size: 0.9rem; width: 100%; padding: 0.75rem 1rem; border-radius: 10px; outline: none; transition: border-color 0.25s; resize: vertical; }
        input:focus, textarea:focus { border-color: #38BDF8 !important; }
        .stat-num { font-family: 'JetBrains Mono', monospace; font-weight: 500; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.6s ease forwards; }
        .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
        .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.6); opacity: 0; } }
        .hero-glow { position: absolute; width: 500px; height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%); pointer-events: none; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: dark ? "rgba(11,17,32,0.85)" : "rgba(248,250,252,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${border}`,
        padding: "0 1.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
          <Logo size={36} />
          <div>
            <div style={{ fontSize: "0.95rem", fontWeight: 700, lineHeight: 1.1, letterSpacing: "0.02em" }}>DAKSA PATRA</div>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: accent1, fontWeight: 600 }}>TECH</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4, display: window.innerWidth < 640 ? "none" : "flex" }}>
          {pages.map(p => (
            <span key={p} className="nav-link"
              style={{ color: page === p ? accent1 : textMuted, background: page === p ? `rgba(56,189,248,0.1)` : "transparent" }}
              onClick={() => setPage(p)}>
              {navLabels[p]}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="toggle-btn"
            onClick={() => setDark(!dark)}
            style={{
              background: dark ? "rgba(56,189,248,0.12)" : "rgba(15,23,42,0.08)",
              color: dark ? accent1 : "#0F172A",
              border: `1px solid ${border}`,
            }}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
          <button className="toggle-btn"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            style={{
              background: "rgba(245,158,11,0.1)",
              color: accent2,
              border: `1px solid rgba(245,158,11,0.2)`,
            }}>
            {lang === "id" ? "EN" : "ID"}
          </button>
        </div>
      </nav>

      {/* BERANDA */}
      {page === "home" && (
        <section style={{ ...sectionStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
          <HexBg dark={dark} />
          <div className="hero-glow" style={{ top: "10%", left: "20%", transform: "translate(-50%,-50%)" }} />
          <div className="hero-glow" style={{ bottom: "20%", right: "10%", background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)" }} />

          <div className="fade-up" style={{ marginBottom: "1.5rem" }}>
            <Logo size={80} />
          </div>

          <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `rgba(56,189,248,0.1)`, border: `1px solid rgba(56,189,248,0.2)`, borderRadius: 999, padding: "0.4rem 1rem", marginBottom: "1.5rem" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent3, display: "inline-block" }} />
            <span style={{ fontSize: "0.8rem", color: accent1, fontWeight: 600, letterSpacing: "0.08em" }}>DAKSA PATRA TECH</span>
          </div>

          <h1 className="fade-up-2" style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 700, lineHeight: 1.15, maxWidth: 700, marginBottom: "1.25rem", ...gradText }}>
            {t.hero.tagline}
          </h1>

          <p className="fade-up-3" style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: textMuted, maxWidth: 560, lineHeight: 1.75, marginBottom: "2.5rem" }}>
            {t.hero.sub}
          </p>

          <div className="fade-up-3" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: "5rem" }}>
            <button className="btn-primary" onClick={() => setPage("services")}>{t.hero.cta1}</button>
            <button className="btn-outline"
              style={{ color: text, border: `1px solid ${border}` }}
              onClick={() => setPage("contact")}>{t.hero.cta2}
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", width: "100%", maxWidth: 700 }}>
            {t.stats.map((s, i) => (
              <div key={i} style={{ ...cardStyle, textAlign: "center" }}>
                <div className="stat-num" style={{ fontSize: "1.8rem", fontWeight: 600, ...gradText }}>{s.value}</div>
                <div style={{ fontSize: "0.72rem", color: textMuted, marginTop: 4, lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* LAYANAN */}
      {page === "services" && (
        <section style={sectionStyle}>
          <HexBg dark={dark} />
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>{t.services.title}</h2>
              <p style={{ color: textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>{t.services.sub}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
              {t.services.items.map((s, i) => (
                <div key={i} className="service-card fade-up" style={{ ...cardStyle, animationDelay: `${i * 0.08}s` }}>
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.75rem", ...gradText }}>{s.icon}</div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.6rem" }}>{s.title}</h3>
                  <p style={{ color: textMuted, fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PORTOFOLIO */}
      {page === "portfolio" && (
        <section style={sectionStyle}>
          <HexBg dark={dark} />
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>{t.portfolio.title}</h2>
              <p style={{ color: textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>{t.portfolio.sub}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
              {t.portfolio.items.map((item, i) => (
                <div key={i} className="portfolio-card fade-up" style={{ ...cardStyle, animationDelay: `${i * 0.08}s`, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accent1}, ${accent2})` }} />
                  <div style={{ display: "inline-block", background: `rgba(245,158,11,0.12)`, color: accent2, fontSize: "0.72rem", fontWeight: 600, padding: "0.25rem 0.75rem", borderRadius: 999, marginBottom: "1rem", letterSpacing: "0.06em" }}>
                    {item.tag}
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.6rem" }}>{item.title}</h3>
                  <p style={{ color: textMuted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1rem" }}>{item.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {item.tech.map((t2, j) => (
                      <span key={j} style={{ fontSize: "0.72rem", background: `rgba(56,189,248,0.1)`, color: accent1, padding: "0.2rem 0.6rem", borderRadius: 6, fontFamily: "'JetBrains Mono', monospace" }}>{t2}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TENTANG */}
      {page === "about" && (
        <section style={sectionStyle}>
          <HexBg dark={dark} />
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>{t.about.title}</h2>
              <p style={{ color: textMuted, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>{t.about.sub}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "3rem" }}>
              <div className="fade-up" style={{ ...cardStyle }}>
                <div style={{ width: 40, height: 3, background: `linear-gradient(90deg, ${accent1}, ${accent3})`, borderRadius: 999, marginBottom: "1rem" }} />
                <p style={{ color: textMuted, lineHeight: 1.8, fontSize: "0.95rem" }}>{t.about.story}</p>
              </div>
              <div className="fade-up fade-up-2" style={{ ...cardStyle }}>
                <div style={{ width: 40, height: 3, background: `linear-gradient(90deg, ${accent3}, ${accent2})`, borderRadius: 999, marginBottom: "1rem" }} />
                <p style={{ color: textMuted, lineHeight: 1.8, fontSize: "0.95rem" }}>{t.about.story2}</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", marginBottom: "3rem" }}>
              {t.about.values.map((v, i) => (
                <div key={i} className="fade-up" style={{ ...cardStyle, display: "flex", gap: "1rem", alignItems: "flex-start", animationDelay: `${i * 0.1}s` }}>
                  <div style={{ fontSize: "1.4rem", ...gradText, flexShrink: 0 }}>{v.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: "0.3rem", fontSize: "0.95rem" }}>{v.title}</div>
                    <div style={{ color: textMuted, fontSize: "0.85rem", lineHeight: 1.6 }}>{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: "1.25rem", textAlign: "center", color: textMuted }}>
                {lang === "id" ? "Tim Kami" : "Our Team"}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
                {t.about.team.map((m, i) => (
                  <div key={i} className="fade-up" style={{ ...cardStyle, textAlign: "center", animationDelay: `${i * 0.1}s` }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%",
                      background: `linear-gradient(135deg, ${accent1}33, ${accent2}33)`,
                      border: `2px solid ${accent1}44`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 0.75rem",
                      fontSize: "1rem", fontWeight: 700, color: accent1,
                    }}>{m.init}</div>
                    <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 3 }}>{m.name}</div>
                    <div style={{ color: textMuted, fontSize: "0.78rem" }}>{m.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* KONTAK */}
      {page === "contact" && (
        <section style={sectionStyle}>
          <HexBg dark={dark} />
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="fade-up" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "2.5rem", fontWeight: 700, ...gradText, marginBottom: "0.75rem" }}>{t.contact.title}</h2>
              <p style={{ color: textMuted, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>{t.contact.sub}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {t.contact.info.map((info, i) => (
                  <div key={i} className="fade-up" style={{ ...cardStyle, display: "flex", gap: "1rem", alignItems: "center", animationDelay: `${i * 0.1}s` }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `rgba(56,189,248,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", ...gradText, flexShrink: 0 }}>{info.icon}</div>
                    <div>
                      <div style={{ fontSize: "0.72rem", color: textMuted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 3 }}>{info.label}</div>
                      <div style={{ fontSize: "0.88rem", fontWeight: 500 }}>{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="fade-up fade-up-2" style={{ ...cardStyle }}>
                {sent ? (
                  <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
                    <h3 style={{ fontWeight: 600, marginBottom: "0.5rem", ...gradText }}>{lang === "id" ? "Pesan Terkirim!" : "Message Sent!"}</h3>
                    <p style={{ color: textMuted, fontSize: "0.9rem" }}>{lang === "id" ? "Kami akan segera menghubungi Anda." : "We'll get back to you shortly."}</p>
                    <button className="btn-primary" style={{ marginTop: "1.5rem" }} onClick={() => setSent(false)}>
                      {lang === "id" ? "Kirim Lagi" : "Send Another"}
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <input type="text" placeholder={t.contact.form.name}
                      style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }} />
                    <input type="email" placeholder={t.contact.form.email}
                      style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }} />
                    <textarea rows={5} placeholder={t.contact.form.message}
                      style={{ background: surfaceAlt, border: `1px solid ${border}`, color: text }} />
                    <button className="btn-primary" onClick={() => setSent(true)} style={{ alignSelf: "flex-start" }}>
                      {t.contact.form.send}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer style={{
        background: dark ? "#070E1B" : "#E2E8F0",
        borderTop: `1px solid ${border}`,
        padding: "1.5rem",
        textAlign: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: "0.5rem" }}>
          <Logo size={24} />
          <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>DAKSA PATRA TECH</span>
        </div>
        <p style={{ color: textMuted, fontSize: "0.78rem" }}>
          © {new Date().getFullYear()} Daksa Patra Tech. {t.footer}.
        </p>
      </footer>
    </div>
  );
}