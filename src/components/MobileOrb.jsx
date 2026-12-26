
import { Code2 } from 'lucide-react'
import './MobileOrb.css'

const technologies = [
  { name: 'HTML', position: 'html' },
  { name: 'CSS', position: 'css' },
  { name: 'JavaScript', position: 'javascript' },
  { name: 'Python', position: 'python' }
]

function MobileOrb() {
  return (
    <div className="mobile-orb" aria-hidden="true">

      <div className="mobile-orb-glow" />

      <div className="mobile-orb-ring ring-one" />
      <div className="mobile-orb-ring ring-two" />
      <div className="mobile-orb-ring ring-three" />

      <div className="mobile-orb-core">
        <div className="mobile-orb-grid" />

        <Code2
          size={48}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>

      {technologies.map((tech, index) => (
        <div
          key={tech.name}
          className={`mobile-orb-tech mobile-orb-${tech.position}`}
          style={{ animationDelay: `${index * 0.4}s` }}
        >
          <span className="mobile-orb-dot" />
          {tech.name}
        </div>
      ))}

      <span className="mobile-orb-caption">
        DEVELOPER UNIVERSE
      </span>

    </div>
  )
}

export default MobileOrb
