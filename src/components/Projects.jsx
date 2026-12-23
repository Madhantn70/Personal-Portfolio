import ProjectCard from './ProjectCard.jsx'
import aquaFeedImage from '../assets/aquafeed.png'
import maddyCafeImage from '../assets/Maddy-cafe.png'
import './Projects.css'

function Projects() {

  const projects = [
    {
      id: 1,
      name: "AquaFeed",
      description: "A full-stack fisheries feed management system for tracking feed inventory, consumption and low-stock items.",
      technologies: [
        "HTML", "CSS", "JavaScript", "Python",
        "Flask", "MySQL", "REST API", "Vercel", "Render"
      ],
      image: aquaFeedImage,
      liveUrl: "https://aquafeed-front.vercel.app/",
      githubUrl: "https://github.com/Madhantn70/fisheries-feed-api",
      githubLabel: "Backend Code"
    },
    {
      id: 2,
      name: "Maddy Cricket Cafe",
      description: "A cricket-themed food ordering website with Supabase integration for data management and user-related functionalities.",
      technologies: [
        "HTML", "CSS", "JavaScript",
        "Supabase", "Vercel", "Render"
      ],
      image: maddyCafeImage,
      liveUrl: "https://maddy-cricket-cafe.vercel.app/",
      githubUrl: "https://github.com/Madhantn70/Maddy-Cricket-Cafe",
      githubLabel: "Source Code"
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
            image={project.image}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
            githubLabel={project.githubLabel}
          />
        ))}

      </div>

    </section>
  )
}

export default Projects