import './Experience.css'

function Experience() {

  const responsibilities = [
    "Developed web applications using HTML, CSS, JavaScript, Python and Flask.",
    "Worked with REST APIs and MySQL databases.",
    "Managed source code using Git and GitHub.",
    "Deployed applications using Vercel and Render.",
    "Identified and resolved application issues."
  ]

  return (
    <section id="experience" className="experience">

      <h2>Experience</h2>

      <article className="experience-card">

        <h3>Full Stack Developer Intern</h3>

        <h4>247 Letters Tech</h4>

        <p className="experience-date">
          June 2025 - July 2025 | Bengaluru, India
        </p>

        <ul>
          {responsibilities.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>

      </article>

    </section>
  )
}

export default Experience