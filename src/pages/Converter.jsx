import { useState, useRef, useCallback } from "react";
import { useCurrencyConverter } from "../hooks/useCurrencyConverter";
import { useHistory } from "../hooks/useHistory";
import "./Converter.css";

const POPULAR = ["USD", "EUR", "GBP", "JPY", "AED", "PKR", "INR", "CAD", "AUD", "CHF"];

export default function Converter() {
  const { currencies, loading, error, lastUpdated, convert, fetchRates } = useCurrencyConverter();
  const { addRecord } = useHistory();

  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [result, setResult] = useState(null);
  const [converting, setConverting] = useState(false);

  // useRef for amount input focus management
  const amountRef = useRef(null);

  const handleSwap = useCallback(() => {
    setFrom(to);
    setTo(from);
    setResult(null);
    amountRef.current?.focus();
  }, [from, to]);

  const handleConvert = useCallback(async () => {
    if (!amount || isNaN(amount) || +amount <= 0) return;
    setConverting(true);
    await fetchRates(from);
    const out = convert(+amount, from, to);
    setResult(out);
    if (out) {
      addRecord({
        amount: +amount,
        from,
        to,
        result: out,
        date: new Date().toLocaleString(),
      });
    }
    setConverting(false);
  }, [amount, from, to, convert, fetchRates, addRecord]);

  const handleQuick = (currency) => {
    setTo(currency);
    setResult(null);
  };

  return (
    <div className="converter-page">
      {/* ── Hero ── */}
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-left fade-up">
            <div className="badge">✦ Live Exchange Rates</div>
            <h1 className="hero-title">
              Empowering Smart<br />
              <span>Currency Decisions</span>
            </h1>
            <p className="hero-sub">
              Real-time rates from 160+ currencies worldwide. Convert with confidence using live market data, custom hooks, and React-powered precision.
            </p>
            <div className="hero-btns">
              <button className="btn btn-primary" onClick={() => document.getElementById("converter-card").scrollIntoView({ behavior: "smooth" })}>
                Start Converting →
              </button>
              <a href="/history" className="btn btn-outline">View History</a>
            </div>
            {lastUpdated && (
              <p className="hero-updated">⏱ Last updated: {lastUpdated}</p>
            )}
          </div>

          <div className="hero-right fade-up delay-2">
            <div className="hero-badge-float">
              <span>160+</span>
              <small>Currencies</small>
            </div>
            <div className="hero-visual">
              {/* Center nucleus */}
              <div className="orb-center">$</div>

              {/* Single orbit ring */}
              <div className="orbit-ring">
                {/* 4 satellites at 0°, 90°, 180°, 270° */}
                <div className="sat sat-0">€</div>
                <div className="sat sat-1">£</div>
                <div className="sat sat-2">¥</div>
                <div className="sat sat-3">Rs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <div className="stats-strip">
        <div className="container stats-grid">
          {[
            { val: "160+", lbl: "Currencies Supported" },
            { val: "24h", lbl: "Rate Refresh Cycle" },
            { val: "99.9%", lbl: "API Uptime" },
            { val: "Free", lbl: "No Hidden Fees" },
          ].map((s) => (
            <div key={s.lbl} className="stat-item">
              <span className="stat-val">{s.val}</span>
              <span className="stat-lbl">{s.lbl}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Converter Card ── */}
      <section className="section" id="converter-section">
        <div className="container converter-section">
          <div className="converter-left">
            <div className="badge">✦ Real-Time Converter</div>
            <h2 className="section-title">
              Convert Any<br /><span>Currency Instantly</span>
            </h2>
            <p className="section-sub">
              Our custom <code>useCurrencyConverter</code> hook fetches live data and caches results using <code>useRef</code> for optimal performance.
            </p>

            {/* Quick currencies */}
            <div className="quick-currencies">
              <p className="quick-label">Popular targets:</p>
              <div className="quick-chips">
                {POPULAR.map((c) => (
                  <button
                    key={c}
                    className={`chip ${to === c ? "chip-active" : ""}`}
                    onClick={() => handleQuick(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* The Card */}
          <div id="converter-card" className="card converter-card fade-up">
            {error && <div className="error-banner">⚠ {error}</div>}

            {/* Amount */}
            <div className="field-group">
              <label className="field-label">Amount</label>
              <input
                ref={amountRef}
                type="number"
                className="field-input"
                value={amount}
                min="0"
                onChange={(e) => { setAmount(e.target.value); setResult(null); }}
                placeholder="Enter amount..."
              />
            </div>

            {/* From / Swap / To */}
            <div className="selectors-row">
              <div className="field-group flex-1">
                <label className="field-label">From</label>
                <select
                  className="field-select"
                  value={from}
                  onChange={(e) => { setFrom(e.target.value); setResult(null); }}
                >
                  {(currencies.length ? currencies : POPULAR).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button className="swap-btn" onClick={handleSwap} title="Swap currencies">
                ⇄
              </button>

              <div className="field-group flex-1">
                <label className="field-label">To</label>
                <select
                  className="field-select"
                  value={to}
                  onChange={(e) => { setTo(e.target.value); setResult(null); }}
                >
                  {(currencies.length ? currencies : POPULAR).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Convert Button */}
            <button
              className="btn btn-primary convert-btn"
              onClick={handleConvert}
              disabled={loading || converting}
            >
              {loading || converting ? (
                <span className="spinner"></span>
              ) : "Convert Now →"}
            </button>

            {/* Result */}
            {result && (
              <div className="result-box fade-up">
                <p className="result-label">{amount} {from} equals</p>
                <p className="result-value">{result} <span>{to}</span></p>
                <p className="result-rate">
                  1 {from} = {(+result / +amount).toFixed(4)} {to}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="ticker-strip">
        <div className="ticker-inner">
          {["USD · US Dollar", "EUR · Euro", "GBP · British Pound", "JPY · Japanese Yen", "AED · UAE Dirham",
            "PKR · Pakistani Rupee", "INR · Indian Rupee", "CAD · Canadian Dollar", "CHF · Swiss Franc", "AUD · Australian Dollar"].map((c, i) => (
            <span key={i}>{c} <span className="ticker-sep">✦</span></span>
          ))}
          {/* Duplicated for seamless loop */}
          {["USD · US Dollar", "EUR · Euro", "GBP · British Pound", "JPY · Japanese Yen", "AED · UAE Dirham",
            "PKR · Pakistani Rupee", "INR · Indian Rupee", "CAD · Canadian Dollar", "CHF · Swiss Franc", "AUD · Australian Dollar"].map((c, i) => (
            <span key={`b${i}`}>{c} <span className="ticker-sep">✦</span></span>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <section className="section features-section">
        <div className="container">
          <div className="features-header">
            <div className="badge">✦ Key Features</div>
            <h2 className="section-title">
              Built on Modern<br /><span>React Architecture</span>
            </h2>
          </div>

          <div className="features-grid">
            {/* Hook */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="feature-title">Custom useCurrencyConverter Hook</h3>
              <p className="feature-desc">Encapsulates all fetch logic, caching with useRef, and conversion math in a clean, reusable hook.</p>
            </div>

            {/* useCallback */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                </svg>
              </div>
              <h3 className="feature-title">useCallback Optimization</h3>
              <p className="feature-desc">All handlers are memoized with useCallback to prevent unnecessary child re-renders.</p>
            </div>

            {/* useEffect / API */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <h3 className="feature-title">useEffect API Integration</h3>
              <p className="feature-desc">Live rates are fetched on mount via useEffect and on-demand when the base currency changes.</p>
            </div>

            {/* React Router */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                </svg>
              </div>
              <h3 className="feature-title">React Router Navigation</h3>
              <p className="feature-desc">Multi-page experience across Converter, History, and About using React Router v6.</p>
            </div>

            {/* History */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <h3 className="feature-title">Persistent History</h3>
              <p className="feature-desc">Custom useHistory hook saves every conversion to localStorage for cross-session tracking.</p>
            </div>

            {/* 160+ Currencies */}
            <div className="card feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f0d000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3 className="feature-title">160+ Currencies</h3>
              <p className="feature-desc">Powered by ExchangeRate-API with support for every major and minor world currency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2 className="section-title">
              Ready to Track Every<br /><span>Exchange Rate?</span>
            </h2>
            <p className="section-sub">
              Start converting now and let our custom hooks handle the heavy lifting.
            </p>
          </div>
          <div className="cta-visual">
            <div className="cta-blob"></div>
            <button
              className="btn btn-primary cta-btn"
              onClick={() => { amountRef.current?.focus(); document.getElementById("converter-card").scrollIntoView({ behavior: "smooth" }); }}
            >
              Get Started Today →
            </button>
            <a href="/history" className="btn btn-outline">View My History</a>
          </div>
        </div>
      </section>
    </div>
  );
}