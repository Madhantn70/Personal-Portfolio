import './Skills.css'

function Skills() {

  const frontend = [
    "HTML", "CSS", "JavaScript"
  ]

  const backend = [
    "Python", "REST APIs"
  ]

  const database = ["MySQL"]

  const tools = [
    "Git", "GitHub", "Postman",
    "Vite", "Render",'Vercel'
  ]

  const learning = [
    "React.js", "Typescript"
  ]

  return (
    <section id="skills" className="skills">

      <h2>Technical Skills</h2>

      <h3>Frontend</h3>
      <div className="skill-list">
        {frontend.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <h3>Backend</h3>
      <div className="skill-list">
        {backend.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <h3>Database</h3>
      <div className="skill-list">
        {database.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <h3>Developer Tools</h3>
      <div className="skill-list">
        {tools.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <h3>Currently Learning</h3>
      <div className="skill-list">
        {learning.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

    </section>
  )
}

export default Skills