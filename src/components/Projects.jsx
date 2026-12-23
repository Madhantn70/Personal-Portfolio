import ProjectCard from './ProjectCard.jsx'
import './Projects.css'

function Projects() {

  const projects = [
    {
      id: 1,
      name: "AquaFeed - Fisheries Feed Management System",
      description: "Developed a full-stack web application for managing fisheries feed inventory, tracking consumption and monitoring low-stock items.",
      technologies: [
        "HTML", "CSS", "JavaScript",
        "Python", "Flask", "MySQL",
        "REST API", "Vercel", "Render"
      ]
    },
    {
      id: 2,
      name: "Maddy Cricket Cafe Platform",
      description: "Developed a cricket-themed food ordering website with Supabase integration for data management and user-related functionalities.",
      technologies: [
        "HTML", "CSS", "JavaScript",
        "Supabase", "Vercel", "Render"
      ]
    }
  ]

  return (
    <section id="projects" className="projects">

      <h2>Featured Projects</h2>

      <div className="projects-grid">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            technologies={project.technologies}
          />
        ))}

      </div>

    </section>
  )
}

export default Projects