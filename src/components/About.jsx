
import { motion, useReducedMotion } from 'motion/react'

import {
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Trophy,
  Lightbulb,
  Medal,
  Award,
  MapPin,
  Target
} from 'lucide-react'

import InfoCard from './InfoCard.jsx'
import './About.css'

const technologies = [
  'HTML',
  'CSS',
  'JavaScript',
  'Python'
]

const achievements = [
  {
    title: 'Code Rush',
    value: '2nd Place',
    description:
      'InnovateX 3.0 · Presidency University, Bengaluru',
    prize: '₹15,000 Prize',
    icon: Trophy
  },
  {
    title: 'Innovation Award',
    value: 'Winner',
    description:
      'Sri Sairam Engineering College, Chennai',
    prize: '₹2,000 Prize',
    icon: Lightbulb
  },
  {
    title: 'Smart India Hackathon',
    value: 'Top 6',
    description:
      'National Level· Carmunicate V2V Communication',
    icon: Medal
  },
  {
    title: 'Paper Presentation',
    value: '1st Prize',
    description:
      'Government College of Engineering, Erode',
    icon: Award
  }
]

function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="about" className="about">

      <div className="about-container">

        {/* Section heading */}

        <motion.div
          className="about-header"
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <p className="about-section-label">
            01 / GET TO KNOW ME
          </p>

          <h2>
            Beyond the <span>code.</span>
          </h2>

          <p className="about-subtitle">
            Curious by nature. Developer by passion.
          </p>
        </motion.div>

        {/* Main Bento Grid */}

        <div className="about-grid">

          <InfoCard
            title="Introduction"
            value="Who I am"
            icon={UserRound}
            className="about-intro-card"
            description="I'm a final-year Electronics and Communication Engineering student at Government College of Engineering, Erode, with a passion for web development and solving real-world problems through technology."
          >
            <p className="about-location">
              <MapPin size={16} />
              Tamil Nadu, India
            </p>
          </InfoCard>

          <InfoCard
            title="Education"
            value="B.E. ECE"
            description="Government College of Engineering, Erode"
            icon={GraduationCap}
            className="about-education-card"
            delay={0.1}
          >
            <span className="about-year">
              2023 — 2027
            </span>
          </InfoCard>

          <InfoCard
            title="Professional Experience"
            value="Full Stack Intern"
            description="Two47 Letters Tech · Bengaluru"
            icon={BriefcaseBusiness}
            className="about-experience-card"
          >
            <span className="about-year">
              June — July 2025
            </span>
          </InfoCard>

          <InfoCard
            title="Development Journey"
            value="Building my foundation"
            icon={Code2}
            className="about-learning-card"
            delay={0.1}
          >
            <div className="about-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <p className="about-learning-text">
              <span className="about-learning-dot" />
              Currently learning React.js
            </p>
          </InfoCard>

        </div>

        {/* Achievements */}

        <div className="about-achievement-heading">
          <Trophy size={21} />

          <h3>Achievements & Milestones</h3>
        </div>

        <div className="about-achievements-grid">

          {achievements.map((achievement, index) => (
            <InfoCard
              key={achievement.title}
              title={achievement.title}
              value={achievement.value}
              description={achievement.description}
              icon={achievement.icon}
              className="about-achievement-card"
              delay={index * 0.08}
            >
              {achievement.prize && (
                <span className="about-prize">
                  {achievement.prize}
                </span>
              )}
            </InfoCard>
          ))}

        </div>

        {/* Availability */}

        <motion.div
          className="about-availability"
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <div className="about-availability-content">

            <div className="about-availability-icon">
              <Target size={26} />
            </div>

            <div>
              <h3>Ready for the next challenge.</h3>

              <p>
                Open to software development internships
                and opportunities to learn and contribute.
              </p>
            </div>

          </div>

          <a href="#contact" className="about-contact-btn">
            Let's connect ↗
          </a>
        </motion.div>

      </div>

    </section>
  )
}

export default About
