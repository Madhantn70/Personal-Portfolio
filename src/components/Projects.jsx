
import { motion, useReducedMotion } from 'motion/react'

import ProjectCard from './ProjectCard.jsx'

import aquaFeedImage from '../assets/aquafeed.webp'
import maddyCafeImage from '../assets/Maddy-cafe.webp'

import './Projects.css'


const projects = [
  {
    id: 1,
    name: 'AquaFeed',
    category: 'Fisheries Management System',

    description:
      'A full-stack fisheries feed management system designed to simplify feed inventory, consumption tracking and low-stock monitoring.',

    highlights: [
      'Feed inventory management',
      'Consumption tracking',
      'Low-stock monitoring',
      'Centralized dashboard'
    ],

    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Flask',
      'MySQL',
      'REST API',
      'Vercel',
      'Render'
    ],

    image: aquaFeedImage,

    liveUrl:
      'https://aquafeed-front.vercel.app/',

    githubUrl:
      'https://github.com/Madhantn70/fisheries-feed-api',

    githubLabel: 'Backend Code',

    accent: '#22d3ee'
  },

  {
    id: 2,
    name: 'Maddy Cricket Cafe',
    category: 'Food Ordering Website',

    description:
      'A cricket-themed food ordering website that combines an engaging visual experience with Supabase integration for data management and user-related functionalities.',

    highlights: [
      'Cricket-inspired user interface',
      'Food ordering experience',
      'Supabase integration',
      'Responsive web design'
    ],

    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Supabase',
      'Vercel',
      'Render'
    ],

    image: maddyCafeImage,

    liveUrl:
      'https://maddy-cricket-cafe.vercel.app/',

    githubUrl:
      'https://github.com/Madhantn70/Maddy-Cricket-Cafe',

    githubLabel: 'Source Code',

    accent: '#fbbf24'
  }
]


function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="projects">

      <div className="projects-container">

        {/* Section heading */}

        <motion.div
          className="projects-header"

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
            amount: 0.2
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: 'easeOut'
          }}
        >
          <p className="projects-section-label">
            03 / SELECTED WORK
          </p>

          <h2>
            Ideas into <span>reality.</span>
          </h2>

          <p className="projects-subtitle">
            Real-world problems. Practical digital solutions.
            Explore the projects that have shaped my
            development journey.
          </p>

        </motion.div>


        {/* Project cards */}

        <div className="projects-grid">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              {...project}
              index={index}
            />
          ))}

        </div>


        {/* GitHub profile link */}

        <div className="projects-more">

          <p>
            Interested in exploring more of my work?
          </p>

          <a
            href="https://github.com/Madhantn70"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore my GitHub ↗
          </a>

        </div>

      </div>

    </section>
  )
}

export default Projects
