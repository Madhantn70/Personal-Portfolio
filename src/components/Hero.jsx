import DeveloperOrb from './DeveloperOrb.jsx'
import { motion, useReducedMotion } from 'motion/react'

import {
  ArrowUpRight,
  Download,
  GitBranch,
  Mail,
  Code2,
  ChevronsDown
} from 'lucide-react'

import './Hero.css'

const technologies = [
  { name: 'HTML', className: 'tech-react' },
  { name: 'CSS', className: 'tech-python' },
  { name: 'JavaScript', className: 'tech-mysql' },
  { name: 'Python', className: 'tech-flask' }
]

function Hero() {

  const reduceMotion = useReducedMotion()

  // Parent animation
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
        delayChildren: reduceMotion ? 0 : 0.2
      }
    }
  }

  // Individual element animation
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        ease: 'easeOut'
      }
    }
  }

  return (

    <section id="home" className="hero">

      {/* Background decoration */}
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-glow hero-glow-one"
           aria-hidden="true" />

      <div className="hero-glow hero-glow-two"
           aria-hidden="true" />

      <div className="hero-container">

        {/* LEFT SIDE */}

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
        >

          {/* Availability badge */}

          <motion.div
            className="hero-availability"
            variants={itemVariants}
          >
            <span className="status-dot" />
            Available for opportunities
          </motion.div>


          {/* Introduction */}

          <motion.p
            className="hero-intro"
            variants={itemVariants}
          >
            Hey, I'm Madhan Thulasi Nagamanikkam
          </motion.p>


          {/* Main heading */}

          <motion.h1 variants={itemVariants}>
            Building digital
            <span className="hero-gradient-text">
              experiences.
            </span>
          </motion.h1>


          {/* Professional role */}

          <motion.p
            className="hero-role"
            variants={itemVariants}
          >
            <Code2 size={21} />
            Aspiring Full Stack Developer
          </motion.p>


          {/* Description */}

          <motion.p
            className="hero-description"
            variants={itemVariants}
          >
            I build practical, user-friendly web applications
using HTML, CSS, JavaScript and Python.
Currently exploring React.js and modern
web development.
          </motion.p>


          {/* Education */}

          <motion.p
            className="hero-education"
            variants={itemVariants}
          >
            Final-year B.E. ECE student · Class of 2027
          </motion.p>


          {/* Action buttons */}

          <motion.div
            className="hero-buttons"
            variants={itemVariants}
          >

            <motion.a
              href="#projects"
              className="hero-primary-btn"
              whileHover={reduceMotion ? {} : {
                scale: 1.05,
                y: -3
              }}
              whileTap={reduceMotion ? {} : {
                scale: 0.97
              }}
            >
              Explore my work
              <ArrowUpRight size={19} />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              className="hero-secondary-btn"
              download
              whileHover={reduceMotion ? {} : {
                scale: 1.05,
                y: -3
              }}
              whileTap={reduceMotion ? {} : {
                scale: 0.97
              }}
            >
              <Download size={18} />
              Resume
            </motion.a>

          </motion.div>


          {/* Social links */}

          <motion.div
            className="hero-socials"
            variants={itemVariants}
          >

            <a
              href="https://github.com/Madhantn70"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitBranch size={21} />
            </a>

            <a
              href="#contact"
              aria-label="Contact me"
            >
              <Mail size={21} />
            </a>

            <span className="hero-social-line" />

            <span className="hero-social-label">
              Let's connect
            </span>

          </motion.div>

        </motion.div>


        {/* RIGHT SIDE - DEVELOPER ORB */}

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : {
            opacity: 0,
            scale: 0.85
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            delay: reduceMotion ? 0 : 0.4
          }}
          aria-hidden="true"
        >

          <DeveloperOrb />
          <div className="orb-container" style={{ display: 'none' }}>

            <div className="orb-glow" />

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit orbit-four" />

            <div className="orb-core">
              <Code2 size={65} strokeWidth={1.5} />
            </div>

            {technologies.map((tech) => (

              <div
                key={tech.name}
                className={`floating-tech ${tech.className}`}
              >
                <span className="tech-dot" />
                {tech.name}
              </div>

            ))}

          </div>

        </motion.div>

      </div>


      {/* Scroll indicator */}

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reduceMotion ? 0 : 1.5,
          duration: reduceMotion ? 0 : 0.6
        }}
      >
        <span>Scroll to explore</span>

        <motion.div
          animate={reduceMotion ? {} : {
            y: [0, 6, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: reduceMotion ? 0 : Infinity
          }}
        >
          <ChevronsDown size={22} />
        </motion.div>

      </motion.a>

    </section>

  )
}

export default Hero
