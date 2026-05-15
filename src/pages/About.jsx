import "./About.css";

const TEAM = [
  { name: "Custom Hooks", role: "useCurrencyConverter", desc: "Handles all fetch logic, useRef caching, and conversion math in one reusable hook.", icon: "🪝" },
  { name: "API Integration", role: "useEffect + fetch", desc: "Live exchange rates fetched on mount and on demand from ExchangeRate-API.", icon: "📡" },
  { name: "Optimization", role: "useCallback + useRef", desc: "Memoized handlers prevent unnecessary re-renders; useRef caches API responses.", icon: "⚡" },
  { name: "Routing", role: "React Router v6", desc: "Declarative multi-page navigation across Converter, History, and About.", icon: "🗺" },
  { name: "State Management", role: "useState + localStorage", desc: "Local state for UI, persistent localStorage for conversion history.", icon: "💾" },
  { name: "Vite Build", role: "Dev Tooling", desc: "Lightning-fast HMR and optimized production builds via Vite + React plugin.", icon: "🏗" },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Header */}
      <section className="page-hero section">
        <div className="container about-hero-inner">
          <div className="fade-up">
            <div className="badge">✦ Project Overview</div>
            <h1 className="section-title">
              Real-Time Currency<br /><span>Converter</span>
            </h1>
            <p className="section-sub">
              A full-featured React application demonstrating advanced patterns: custom hooks, useEffect API integration, useCallback optimization, useRef caching, and React Router multi-page navigation.
            </p>
          </div>
          <div className="about-tag-cloud fade-up delay-2">
            {["React 18", "React Router v6", "Custom Hooks", "useEffect", "useCallback", "useRef", "useState", "Vite", "ExchangeRate-API", "LocalStorage"].map(t => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architecture ── */}
      <section className="section">
        <div className="container">
          <div className="badge">✦ Architecture</div>
          <h2 className="section-title">
            Key <span>Deliverables</span>
          </h2>
          <div className="about-grid">
            {TEAM.map((item) => (
              <div key={item.name} className="card about-card fade-up">
                <div className="about-icon">{item.icon}</div>
                <div className="about-role">{item.role}</div>
                <h3 className="about-name">{item.name}</h3>
                <p className="about-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker-strip">
        <div className="ticker-inner">
          {Array(8).fill("Creativity ✦ Excellence ✦ Reliability ✦ Performance").map((t, i) => (
            <span key={i}>{t} &nbsp;&nbsp;&nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ── How it works ── */}
      <section className="section how-section">
        <div className="container">
          <div className="badge">✦ Data Flow</div>
          <h2 className="section-title">How It <span>Works</span></h2>

          <div className="steps">
            {[
              { step: "01", title: "Mount & Fetch", desc: "On first render, useEffect inside useCurrencyConverter fires a fetch to ExchangeRate-API with USD as default base." },
              { step: "02", title: "Cache with useRef", desc: "Fetched rates are stored in a cacheRef object — switching base currencies reuses cached data instead of re-fetching." },
              { step: "03", title: "User Converts", desc: "Amount, from-currency, and to-currency are held in useState. The convert() function — wrapped in useCallback — performs the math." },
              { step: "04", title: "History Saved", desc: "Each successful conversion is passed to useHistory's addRecord(), persisting the result to localStorage." },
              { step: "05", title: "Navigate Freely", desc: "React Router v6 renders Converter, History, or About pages based on the URL — no page reload needed." },
            ].map((s) => (
              <div key={s.step} className="step-row">
                <div className="step-num">{s.step}</div>
                <div>
                  <h4 className="step-title">{s.title}</h4>
                  <p className="step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial-style quote */}
      <section className="quote-section section">
        <div className="container">
          <div className="quote-card card">
            <div className="quote-icon">"</div>
            <p className="quote-text">
              This project validates my ability to handle side effects with useEffect, abstract complex logic into custom hooks, optimize renders with useCallback and useRef, and implement multi-page navigation with React Router — all within a production-grade, beautifully themed interface.
            </p>
            <div className="quote-author">
              <div className="quote-avatar">👨‍💻</div>
              <div>
                <strong>Developer</strong>
                <span>Yamna Fatima</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}