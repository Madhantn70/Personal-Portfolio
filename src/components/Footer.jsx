
import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  Mail,
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Heart
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa'

import './Footer.css'


// Quick navigation links

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' }
]


// Social media links

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/Madhantn70',
    icon: FaGithub,
    external: true
  },

  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/madhan-thulasi-nagamanikkam-1a031527a/',
    icon: FaLinkedinIn,
    external: true
  },

  {
    name: 'Email',
    href: 'mailto:madhantn70@gmail.com',
    icon: Mail,
    external: false
  }
]


function Footer() {

  const year = new Date().getFullYear()

  const reduceMotion = useReducedMotion()


  // Scroll back to the top

  function handleBackToTop() {

    window.scrollTo({
      top: 0,

      behavior: reduceMotion
        ? 'instant'
        : 'smooth'
    })
  }


  return (

    <footer className="footer">

      <div className="footer-container">


        {/* Main footer content */}

        <motion.div

          className="footer-main"

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: false,
            amount: 0.15
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: 'easeOut'
          }}
        >


          {/* Personal branding */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              aria-label="Madhan - Home"
            >
              Madhan <span>T N</span>
            </a>

            <p className="footer-role">
              Aspiring Full Stack Developer
            </p>

            <p className="footer-description">
              Passionate about building meaningful
              digital experiences and continuously
              learning new technologies.
            </p>


            {/* Social icons */}

            <div className="footer-socials">

              {socialLinks.map((social) => {

                const Icon = social.icon

                return (

                  <motion.a

                    key={social.name}

                    href={social.href}

                    target={
                      social.external
                        ? '_blank'
                        : undefined
                    }

                    rel={
                      social.external
                        ? 'noopener noreferrer'
                        : undefined
                    }

                    className="footer-social-link"

                    aria-label={social.name}

                    title={social.name}

                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -4,
                            scale: 1.08
                          }
                    }

                    whileTap={
                      reduceMotion
                        ? undefined
                        : { scale: 0.95 }
                    }
                  >

                    <Icon size={20} />

                  </motion.a>

                )
              })}

            </div>

          </div>


          {/* Quick navigation */}

          <nav
            className="footer-navigation"
            aria-label="Footer navigation"
          >

            <h3>Quick Links</h3>

            <ul>

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a href={link.href}>

                    <span className="footer-link-dot" />

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </nav>


          {/* Contact information */}

          <div className="footer-connect">

            <h3>Let's Connect</h3>

            <div className="footer-availability">

              <span className="footer-status-dot" />

              Available for opportunities

            </div>

            <p className="footer-location">

              <MapPin size={16} />

              Tamil Nadu, India

            </p>

            <a
              href="mailto:madhantn70@gmail.com"
              className="footer-email"
            >

              <Mail size={16} />

              <span>
                madhantn70@gmail.com
              </span>

            </a>

            <a
              href="#contact"
              className="footer-contact-link"
            >

              Get in touch

              <ArrowUpRight size={17} />

            </a>

          </div>

        </motion.div>


        {/* Footer bottom */}

        <div className="footer-bottom">


          <div className="footer-bottom-info">

            <p className="footer-copyright">

              © {year} Madhan Thulasi Nagamanikkam.
              All rights reserved.

            </p>

            <p className="footer-credit">

              Built with React, Motion &

              <Heart
                size={14}
                className="footer-heart"
                aria-label="love"
              />

            </p>

          </div>


          {/* Back to top */}

          <motion.button

            type="button"

            className="footer-back-top"

            onClick={handleBackToTop}

            aria-label="Back to top"

            title="Back to top"

            whileHover={
              reduceMotion
                ? undefined
                : { y: -4 }
            }

            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.95 }
            }
          >

            <ArrowUp size={21} />

          </motion.button>

        </div>

      </div>

    </footer>
  )
}

export default Footer
