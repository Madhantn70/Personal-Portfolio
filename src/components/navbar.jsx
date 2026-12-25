
import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import './navbar.css'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' }
]

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  const reduceMotion = useReducedMotion()

  // Detect scrolling and active section
  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 30)

      const sections = [...links, {
        name: 'Contact',
        href: '#contact'
      }]

      let current = '#home'

      sections.forEach((link) => {

        const section = document.querySelector(link.href)

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          current = link.href
        }

      })

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5

      if (atBottom && window.scrollY > 0) {
        current = '#contact'
      }

      setActiveLink(current)

    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])

  // Close mobile menu when Escape is pressed
  useEffect(() => {

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [])

  const handleNavigation = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
  }

  return (

    <motion.header
      className="navbar-wrapper"
      initial={reduceMotion ? false : {
        opacity: 0,
        y: -30
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6
      }}
    >

      <nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        aria-label="Main navigation"
      >

        {/* Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={() => handleNavigation('#home')}
        >
          Madhan <span>T N</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="nav-links">

          {links.map((link) => (

            <li key={link.name}>

              <a
                href={link.href}
                className={
                  activeLink === link.href
                    ? 'active-link'
                    : ''
                }
                aria-current={
                  activeLink === link.href
                    ? 'location'
                    : undefined
                }
                onClick={() => handleNavigation(link.href)}
              >

                {link.name}

                {activeLink === link.href && (

                  <motion.span
                    className="nav-indicator"
                    layoutId={
                      reduceMotion
                        ? undefined
                        : 'nav-indicator'
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 350,
                      damping: 30
                    }}
                  />

                )}

              </a>

            </li>

          ))}

        </ul>

        {/* Desktop Contact Button */}
        <motion.a
          href="#contact"
          className="nav-contact"
          whileHover={reduceMotion ? {} : { scale: 1.05 }}
          whileTap={reduceMotion ? {} : { scale: 0.95 }}
          onClick={() => handleNavigation('#contact')}
        >
          Let's talk
          <ArrowUpRight size={17} />
        </motion.a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>

          {menuOpen && (

            <motion.ul
              id="mobile-nav-menu"
              className="mobile-nav-links"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: -10,
                scale: 0.98
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={reduceMotion ? { opacity: 0 } : {
                opacity: 0,
                y: -10,
                scale: 0.98
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25
              }}
            >

              {links.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    className={
                      activeLink === link.href
                        ? 'active-link'
                        : ''
                    }
                    onClick={() => handleNavigation(link.href)}
                  >
                    {link.name}
                  </a>

                </li>

              ))}

              <li>

                <a
                  href="#contact"
                  className="mobile-contact"
                  onClick={() => handleNavigation('#contact')}
                >
                  Let's talk
                  <ArrowUpRight size={18} />
                </a>

              </li>

            </motion.ul>

          )}

        </AnimatePresence>

      </nav>

    </motion.header>

  )
}

export default Navbar
