import { useState } from 'react'
import './navbar.css'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" }
  ]

  return (
    <nav className="navbar">

      <h2 className="navbar-logo">Madhan.</h2>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul
        id="nav-menu"
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

    </nav>
  )
}

export default Navbar