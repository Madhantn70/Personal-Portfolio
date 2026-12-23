function ProjectCard({ name, description, technologies }) {
  return (
    <article className="project-card">

      <h3>{name}</h3>

      <p>{description}</p>

      <div className="project-technologies">
        {technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

    </article>
  )
}

export default ProjectCard