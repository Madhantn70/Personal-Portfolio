
import { lazy, Suspense, useRef } from 'react'

import {
  motion,
  useReducedMotion,
  useInView
} from 'motion/react'

import {
  ArrowUpRight,
  Download,
  Mail,
  Code2,
  ChevronsDown
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import './Hero.css'


// Lazy load the heavy 3D component

const DeveloperOrb = lazy(
  () => import('./DeveloperOrb.jsx')
)


// Lightweight loading placeholder

function OrbFallback() {

  return (

    <div className="orb-fallback">

      <div className="orb-fallback-glow" />

      <div className="orb-fallback-ring" />

      <div className="orb-fallback-core">

        <Code2 size={48} strokeWidth={1.5} />

      </div>

      <span className="orb-fallback-label">
        DEVELOPER UNIVERSE
      </span>

    </div>

  )
}


function Hero() {

  const reduceMotion = useReducedMotion()
  const orbRef = useRef(null)

const shouldLoadOrb = useInView(orbRef, {
  once: true,
  amount: 0.1
})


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

      <div
        className="hero-grid"
        aria-hidden="true"
      />

      <div
        className="hero-glow hero-glow-one"
        aria-hidden="true"
      />

      <div
        className="hero-glow hero-glow-two"
        aria-hidden="true"
      />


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

            I build practical, user-friendly web
            applications using HTML, CSS, JavaScript
            and Python. Currently exploring React.js
            and modern web development.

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

              whileHover={
                reduceMotion
                  ? undefined
                  : { scale: 1.05, y: -3 }
              }

              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.97 }
              }
            >

              Explore my work

              <ArrowUpRight size={19} />

            </motion.a>


            <motion.a

              href="/resume.pdf"

              className="hero-secondary-btn"

              download

              whileHover={
                reduceMotion
                  ? undefined
                  : { scale: 1.05, y: -3 }
              }

              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.97 }
              }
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

            <motion.a

              href="https://github.com/Madhantn70"

              target="_blank"

              rel="noopener noreferrer"

              aria-label="GitHub profile"

              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -3, scale: 1.08 }
              }

              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.92 }
              }
            >

              <FaGithub
  size={21}
  aria-hidden="true"
  focusable="false"
/>

            </motion.a>


            <motion.a

              href="#contact"

              aria-label="Contact me"

              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -3, scale: 1.08 }
              }

              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.92 }
              }
            >

              <Mail size={21} />

            </motion.a>


            <span className="hero-social-line" />

            <span className="hero-social-label">

              Let's connect

            </span>

          </motion.div>

        </motion.div>


 
{/* RIGHT SIDE - DEVELOPER ORB */}

<motion.div
  ref={orbRef}
  className="hero-visual"

  initial={
    reduceMotion
      ? false
      : { opacity: 0, scale: 0.85 }
  }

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

  {shouldLoadOrb ? (

    <Suspense fallback={<OrbFallback />}>

      <DeveloperOrb />

    </Suspense>

  ) : (

    <OrbFallback />

  )}

    </motion.div>

  </div>

  {/* Scroll indicator */}

  <motion.a

        href="#about"

        className="hero-scroll"

        initial={
          reduceMotion
            ? false
            : { opacity: 0 }
        }

        animate={{ opacity: 1 }}

        transition={{
          delay: reduceMotion ? 0 : 1.5,
          duration: reduceMotion ? 0 : 0.6
        }}
      >

        <span>Scroll to explore</span>

        <motion.div

          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, 6, 0] }
          }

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
