
import { motion, useReducedMotion } from 'motion/react'

import {
  Monitor,
  Terminal,
  Database,
  Network,
  Wrench,
  BookOpen,
  Server
} from 'lucide-react'

import {
  SiHtml5,
  SiJavascript,
  SiPython,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
  SiRender,
  SiVercel,
  SiReact,
  SiTypescript
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import SkillCard from './SkillCard.jsx'
import './Skills.css'


// Skill categories

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building interactive web experiences',
    icon: Monitor,
    className: 'skills-frontend',
    skills: [
      {
        name: 'HTML',
        description: 'Web structure',
        icon: SiHtml5,
        color: '#E34F26'
      },
      {
        name: 'CSS',
        description: 'Styling & layouts',
        icon: FaCss3Alt,
        color: '#38BDF8'
      },
      {
        name: 'JavaScript',
        description: 'Web interactivity',
        icon: SiJavascript,
        color: '#F7DF1E'
      }
    ]
  },
  {
    title: 'Programming',
    description: 'Logic and problem solving',
    icon: Terminal,
    className: 'skills-programming',
    skills: [
      {
        name: 'Python',
        description: 'Programming fundamentals',
        icon: SiPython,
        color: '#60A5FA'
      }
    ]
  },
  {
    title: 'Technical Exposure',
    description: 'Technologies explored through projects',
    icon: Server,
    className: 'skills-exposure',
    skills: [
      {
        name: 'MySQL',
        description: 'Relational databases',
        icon: SiMysql,
        color: '#38BDF8'
      },
      {
        name: 'REST APIs',
        description: 'Application communication',
        icon: Network,
        color: '#22D3EE'
      }
    ]
  },
  {
    title: 'Developer Tools',
    description: 'Development and deployment workflow',
    icon: Wrench,
    className: 'skills-tools',
    skills: [
      {
        name: 'Git',
        description: 'Version control',
        icon: SiGit,
        color: '#F05032'
      },
      {
        name: 'GitHub',
        description: 'Code collaboration',
        icon: SiGithub,
        color: '#F8FAFC'
      },
      {
        name: 'Postman',
        description: 'API testing',
        icon: SiPostman,
        color: '#FF6C37'
      },
      {
        name: 'Vite',
        description: 'Frontend tooling',
        icon: SiVite,
        color: '#A78BFA'
      },
      {
        name: 'Render',
        description: 'Cloud deployment',
        icon: SiRender,
        color: '#A78BFA'
      },
      {
        name: 'Vercel',
        description: 'Web hosting',
        icon: SiVercel,
        color: '#F8FAFC'
      }
    ]
  },
  {
    title: 'Currently Learning',
    description: 'Expanding my technical knowledge',
    icon: BookOpen,
    className: 'skills-learning',
    learning: true,
    skills: [
      {
        name: 'React.js',
        description: 'Component-based UI',
        icon: SiReact,
        color: '#61DAFB'
      },
      {
        name: 'TypeScript',
        description: 'Typed JavaScript',
        icon: SiTypescript,
        color: '#60A5FA'
      }
    ]
  }
]


function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="skills" className="skills">

      <div className="skills-container">

        {/* Section heading */}

        <motion.div
          className="skills-header"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6
          }}
        >
          <p className="skills-section-label">
            02 / MY TECH STACK
          </p>

          <h2>
            Tools I <span>build with.</span>
          </h2>

          <p className="skills-subtitle">
            My technical foundation and the
            technologies I'm actively exploring.
          </p>
        </motion.div>


        {/* Skills categories */}

        <div className="skills-bento">

          {skillGroups.map((group) => {
            const GroupIcon = group.icon

            return (
              <div
                key={group.title}
                className={`skill-group ${group.className}`}
              >
                <div className="skill-group-header">

                  <div className="skill-group-icon">
                    <GroupIcon size={23} />
                  </div>

                  <div>
                    <h3>{group.title}</h3>

                    <p>{group.description}</p>
                  </div>

                </div>

                <div className="skill-group-grid">

                  {group.skills.map((skill, index) => (
                    <SkillCard
                      key={skill.name}
                      {...skill}
                      learning={group.learning}
                      delay={index * 0.07}
                    />
                  ))}

                </div>
              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Skills
