import "../css/projects.css";
import ProjectCard from "./projectscard";
import videocard from "../videobelajar_card.png";
import porto from "../porto.jpeg"
import comming from "../beriutnya.jpg"

const projects = [
  {
    number: "01",
    name: "Video Belajar",
    category: "EDUCATION PLATFORM · REACT",
    tags: ["React", "Redux Toolkit", "Node.js", "MySQL"],
    demo: "https://videobelajar.vercel.app",
    github: "https://github.com/saputrailyas646-png/videobelajar",
    docs: {
      folder: "/docs/videobelajar",
      pages: 15,
      pdf: "/docs/videobelajar/Dokumentasi_VideoBelajar.pdf",
    },
    color: "#dbe7f3",
    image: videocard,
  },
  {
    number: "02",
    name: "Personal Portfolio",
    category: "PERSONAL PROJECT · WEB",
    tags: ["java script", "React", "Responsive"],
    demo: "https://portfolio-ilyas-five.vercel.app/",
    github: "https://github.com/saputrailyas646-png/portfolio-ilyas",
    color: "#f3e4d8",
    image: porto,
  },
  {
    number: "03",
    name: "Future Project",
    category: "EXPLORATION · DEVELOPMENT",
    tags: ["UI Design", "Web", "Learning"],
    color: "#e2edd9",
    image: comming,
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
          <ProjectCard
            key={project.number}
            index={index}
            description={t.projects.descriptions[index]}
            subtitle={t.projects.subtitles[index]}
            features={t.projects.features[index]}
            featuresLabel={t.projects.featuresLabel}
            demoLabel={t.projects.demoLabel}
            docsLabel={t.projects.docsLabel}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
