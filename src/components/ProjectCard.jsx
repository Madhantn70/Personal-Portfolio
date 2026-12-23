function ProjectCard({
  name,
  description,
  technologies,
  image,
  liveUrl,
  githubUrl,
  githubLabel
}) {

  return (
    <article className="project-card">

      {image && (
        <img
          src={image}
          alt={`${name} application screenshot`}
          className="project-image"
          loading="lazy"
        />
      )}

      <h3>{name}</h3>

      <p>{description}</p>

      <div className="project-technologies">
        {technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="project-links">

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-btn"
          >
            Live Demo ↗
          </a>
        )}

        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            {githubLabel || "Source Code"}
          </a>
        )}

      </div>

    </article>
  )
}

export default ProjectCard