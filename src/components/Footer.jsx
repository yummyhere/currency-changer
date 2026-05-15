import { NavLink } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-main">currency</span>
            <span className="logo-accent">X</span>
          </div>
          <p className="footer-tagline">
            Real-time exchange rates at your fingertips.<br />
            Built with precision. Powered by live data.
          </p>
          <div className="footer-socials">
            <span className="social-chip">Twitter</span>
            <span className="social-chip">GitHub</span>
            <span className="social-chip">LinkedIn</span>
          </div>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <NavLink to="/">Converter</NavLink>
          <NavLink to="/history">History</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>

        <div className="footer-col">
          <h4>Let's Connect</h4>
          <a href="mailto:hello@currencyx.io">hello@currencyx.io</a>
          <span>+1 (800) 123-4567</span>
        </div>

        <div className="footer-col">
          <h4>Data Source</h4>
          <a href="https://exchangerate-api.com" target="_blank" rel="noreferrer">ExchangeRate-API</a>
          <span>Updates every 24 hours</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} CurrencyX. All rights reserved.</span>
          <span>Designed with purpose. Built with React.</span>
        </div>
      </div>
    </footer>
  );
}