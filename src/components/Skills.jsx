import "../css/skills.css"


const skills = [
  "HTML5",
  "CSS3",
  "tailwind css",
  "JavaScript",
  "React",
  "Node",
  "Next.js",
  "Postman",
  "MySQL",
  "Git",
  "GitHub",
  "Express",
  "Axios",
  "Zustand",git

  
];

function Skills({ t }) {
  return (
    <section className="skills section" id="skills">
      <div className="section-label">
        <span>{t.skills.label}</span>
        <span>{t.skills.tagline}</span>
      </div>

      <div className="skills-content">
        <div className="skills-heading">
          <h2>
            {t.skills.title1}
            <br />
            <span>{t.skills.title2}</span>
          </h2>

          <p>{t.skills.description}</p>
        </div>

        <div className="skill-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span className="skill-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{skill}</span>

              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
