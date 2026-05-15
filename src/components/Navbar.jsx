import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Logo */}
        <NavLink to="/" className="logo">
          <span className="logo-icon">⬡</span>
          <span>
            <span className="logo-main">currency</span>
            <span className="logo-accent">X</span>
          </span>
        </NavLink>

        {/* Links */}
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Converter
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            History
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            About
          </NavLink>
        </nav>

        {/* CTA */}
        <NavLink to="/" className="btn btn-primary nav-cta">
          Convert Now →
        </NavLink>
      </div>
    </header>
  );
}