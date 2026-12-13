import "../css/projects.css"
const projects = [
  {
    number: "01",
    name: "Video Belajar",
    category: "EDUCATION PLATFORM · REACT",
    tags: ["React", "CSS", "JavaScript"],
    link: "https://github.com/saputrailyas646-png/videobelajar",
  },
  {
    number: "02",
    name: "Personal Portfolio",
    category: "PERSONAL PROJECT · WEB",
    tags: ["React", "Vite", "Responsive"],
    link: "#",
  },
  {
    number: "03",
    name: "Future Project",
    category: "EXPLORATION · DEVELOPMENT",
    tags: ["UI Design", "Web", "Learning"],
    link: "#",
  },
];

function Projects({ t }) {
  return (
    <section className="projects section" id="projects">
      <div className="section-label">
        <span>{t.projects.label}</span>
        <span>{t.projects.tagline}</span>
      </div>

      <div className="projects-heading">
        <h2>{t.projects.title}</h2>

        <p>
          {t.projects.subtitle1}
          <br />
          {t.projects.subtitle2}
        </p>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <span className="project-category">{project.category}</span>

              <h3>{project.name}</h3>

              <p>{t.projects.descriptions[index]}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={
                project.link.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="project-link"
              aria-label={`View ${project.name}`}
            >
              ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
