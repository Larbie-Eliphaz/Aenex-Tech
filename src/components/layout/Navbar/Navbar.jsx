import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import Logo from '@/components/ui/Logo/Logo'
import Button from '@/components/ui/Button/Button'
import { navLinks } from '@/data/navLinks'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Aenex Tech home">
          <Logo />
        </Link>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`navbar__bars ${open ? 'navbar__bars--open' : ''}`} />
        </button>

        <nav
          id="primary-nav"
          className={`navbar__nav ${open ? 'navbar__nav--open' : ''}`}
        >
          <ul className="navbar__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button href="/contact" variant="accent" size="sm">
            Get in touch
          </Button>
        </nav>
      </div>
    </header>
  )
}