import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <div className="brand">SmileCare</div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-center ${menuOpen ? "show-menu" : ""}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMenuOpen(false)}
          >
            About us
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </NavLink>

          <NavLink
            to="/dentists"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMenuOpen(false)}
          >
            Dentists
          </NavLink>

          
        </div>

        <div className={`nav-buttons ${menuOpen ? "show-menu" : ""}`}>
          <Link to="/contact" className="contact-btn">
  Contact
</Link>
         <Link to="/appointment" className="book-btn">
  Book Appointment
</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;