
import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  Briefcase,
  CalendarDays,
  MapPin,
  CheckCircle2,
  Code2,
  Sparkles
} from 'lucide-react'

import './Experience.css'


const experiences = [
  {
    id: 1,

    role: 'Full Stack Developer Intern',

    company: 'Two47 Letters Tech',

    duration: 'June 2025 - July 2025',

    location: 'Bengaluru, India',

    type: 'Internship',

    year: '2025',

    description:
      'Gained hands-on experience in software development by contributing to web applications and exploring professional development workflows.',

    responsibilities: [
      'Contributed to web application development using HTML, CSS, JavaScript and Python, with exposure to Flask.',

      'Worked with REST APIs and MySQL databases as part of project development.',

      'Managed source code using Git and GitHub.',

      'Gained practical experience in application deployment using Vercel and Render.',

      'Identified and resolved application issues through debugging and testing.'
    ],

    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'Flask',
      'REST APIs',
      'MySQL',
      'Git',
      'GitHub',
      'Vercel',
      'Render'
    ]
  }
]


const listVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15
    }
  }
}


const itemVariants = {
  hidden: {
    opacity: 0,
    x: -15
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  }
}


function Experience() {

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

    card.style.setProperty(
      '--experience-mouse-x',
      `${event.clientX - rect.left}px`
    )

    card.style.setProperty(
      '--experience-mouse-y',
      `${event.clientY - rect.top}px`
    )
  }


  return (

    <section
      id="experience"
      className="experience"
    >

      <div className="experience-container">


        {/* Section heading */}

        <motion.div

          className="experience-header"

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

          <p className="experience-section-label">
            04 / PROFESSIONAL JOURNEY
          </p>

          <h2>
            Learning by <span>doing.</span>
          </h2>

          <p className="experience-subtitle">
            Turning academic knowledge into real-world
            development experience.
          </p>

        </motion.div>


        {/* Experience timeline */}

        <div className="experience-timeline">

          {experiences.map((experience) => (

            <div
              className="experience-timeline-item"
              key={experience.id}
            >

              {/* Timeline indicator */}

              <div
                className="experience-timeline-dot"
                aria-hidden="true"
              >
                <span />
              </div>


              {/* Experience card */}

              <motion.article

                className="experience-card"

                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 40,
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

                <div
                  className="experience-spotlight"
                  aria-hidden="true"
                />


                {/* Card top */}

                <div className="experience-card-top">

                  <div className="experience-icon">
                    <Briefcase size={30} />
                  </div>

                  <span className="experience-type">

                    <span />

                    {experience.type} / {experience.year}

                  </span>

                </div>


                {/* Role and company */}

                <h3>{experience.role}</h3>

                <h4>{experience.company}</h4>


                {/* Internship information */}

                <div className="experience-meta">

                  <div className="experience-meta-item">

                    <CalendarDays size={17} />

                    <span>{experience.duration}</span>

                  </div>

                  <div className="experience-meta-item">

                    <MapPin size={17} />

                    <span>{experience.location}</span>

                  </div>

                </div>


                <p className="experience-description">
                  {experience.description}
                </p>


                {/* Responsibilities */}

                <div className="experience-responsibilities">

                  <h5>KEY RESPONSIBILITIES</h5>

                  <motion.ul

                    variants={
                      reduceMotion
                        ? undefined
                        : listVariants
                    }

                    initial={
                      reduceMotion
                        ? false
                        : 'hidden'
                    }

                    whileInView="visible"

                    viewport={{
                      once: false,
                      amount: 0.2
                    }}
                  >

                    {experience.responsibilities.map(
                      (task) => (

                        <motion.li

                          key={task}

                          variants={
                            reduceMotion
                              ? undefined
                              : itemVariants
                          }
                        >

                          <CheckCircle2 size={18} />

                          <span>{task}</span>

                        </motion.li>

                      )
                    )}

                  </motion.ul>

                </div>


                {/* Technology stack */}

                <div className="experience-stack">

                  <h5>
                    <Code2 size={16} />

                    TECHNOLOGIES EXPLORED
                  </h5>

                  <div className="experience-technologies">

                    {experience.technologies.map(
                      (technology) => (

                        <span key={technology}>
                          {technology}
                        </span>

                      )
                    )}

                  </div>

                </div>

              </motion.article>

            </div>

          ))}


          {/* Timeline ending */}

          <div className="experience-timeline-end">

            <span />

          </div>

        </div>


        {/* Closing message */}

        <motion.div

          className="experience-closing"

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: false,
            amount: 0.3
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.5
          }}
        >

          <Sparkles size={20} />

          <p>
            Always learning. Always building.
          </p>

        </motion.div>

      </div>

    </section>
  )
}

export default Experience
