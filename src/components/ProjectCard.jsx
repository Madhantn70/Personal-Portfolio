
import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  ArrowUpRight,
  Code2,
  CheckCircle2,
  Globe
} from 'lucide-react'


function ProjectCard({
  name,
  category,
  description,
  highlights = [],
  technologies = [],
  image,
  liveUrl,
  githubUrl,
  githubLabel,
  accent = '#818cf8',
  index = 0
}) {
  const reduceMotion = useReducedMotion()


  // Mouse-following spotlight

  function handlePointerMove(event) {
    if (
      reduceMotion ||
      event.pointerType !== 'mouse'
    ) {
      return
    }

    const card = event.currentTarget

    const rect = card.getBoundingClientRect()

    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    card.style.setProperty(
      '--mouse-x',
      `${x}px`
    )

    card.style.setProperty(
      '--mouse-y',
      `${y}px`
    )
  }


  return (
    <motion.article

      className={`project-card ${
        index % 2 !== 0
          ? 'project-reversed'
          : ''
      }`}

      style={{
        '--project-accent': accent
      }}

      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 45,
              scale: 0.97
            }
      }

      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1
      }}

      viewport={{
        once: false,
        amount: 0.15
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.65,
        ease: 'easeOut'
      }}

      onPointerMove={handlePointerMove}
    >

      {/* Spotlight effect */}

      <div
        className="project-spotlight"
        aria-hidden="true"
      />


      {/* Project screenshot */}

      <div className="project-visual">

        <div className="project-browser">

          <div className="project-browser-bar">

            <div className="project-browser-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="project-browser-title">
              <Globe size={12} />
              {name}
            </div>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${name} live demo`}
                className="project-browser-link"
              >
                <ArrowUpRight size={16} />
              </a>
            )}

          </div>

          {image && (
            <div className="project-image-wrapper">

              <img
                src={image}
                alt={`${name} application screenshot`}
                className="project-image"
                loading="lazy"
                decoding="async"
              />

            </div>
          )}

        </div>

        <div className="project-visual-caption">
          <span />
          Application preview
        </div>

      </div>


      {/* Project information */}

      <div className="project-content">

        <div className="project-category">

          <span className="project-number">
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="project-category-line" />

          <span>{category}</span>

        </div>


        <h3>{name}</h3>

        <p className="project-description">
          {description}
        </p>


        {/* Key features */}

        <div className="project-highlights">

          {highlights.map((highlight) => (
            <div
              className="project-highlight"
              key={highlight}
            >
              <CheckCircle2 size={16} />

              <span>{highlight}</span>
            </div>
          ))}

        </div>


        {/* Technology stack */}

        <div className="project-stack">

          <p className="project-stack-label">
            TECHNOLOGIES USED
          </p>

          <div className="project-technologies">

            {technologies.map((tech) => (
              <span key={tech}>
                {tech}
              </span>
            ))}

          </div>

        </div>


        {/* Project links */}

        <div className="project-links">

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="demo-btn"
            >
              <Globe size={17} />

              Live Demo

              <ArrowUpRight size={17} />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              <Code2 size={18} />

              {githubLabel || 'Source Code'}

              <ArrowUpRight size={16} />
            </a>
          )}

        </div>

      </div>

    </motion.article>
  )
}

export default ProjectCard
