import "../assets/styles/global.css";
import "../assets/styles/home.css";
import joe from "../joe.jpg";

const projects = [
  {
    number: "01",
    name: "Video Belajar",
    category: "EDUCATION PLATFORM · REACT",
    description:
      "Platform pembelajaran digital dengan halaman kategori, detail kelas, autentikasi, dan antarmuka responsif.",
    tags: ["React", "CSS", "JavaScript"],
    link: "https://github.com/saputrailyas646-png/videobelajar",
  },
  {
    number: "02",
    name: "Personal Portfolio",
    category: "PERSONAL PROJECT · WEB",
    description:
      "Ruang digital untuk menampilkan perjalanan belajar, kemampuan, dan eksplorasi dalam pengembangan web.",
    tags: ["React", "Vite", "Responsive"],
    link: "#",
  },
  {
    number: "03",
    name: "Future Project",
    category: "EXPLORATION · DEVELOPMENT",
    description:
      "Eksperimen berikutnya dalam membangun pengalaman digital yang sederhana, intuitif, dan bermanfaat.",
    tags: ["UI Design", "Web", "Learning"],
    link: "#",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Vite",
  "Git",
  "Responsive Design",
  "UI Development",
];

/* =========================================
   NAVBAR
========================================= */

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        ILYAS<span>SAPUTRA</span>
      </a>

      <details className="nav-menu">
        <summary className="menu-toggle" aria-label="Open navigation menu">
          <span className="menu-line"></span>
          <span className="menu-line"></span>
        </summary>

        <div className="nav-menu-panel">
          <a href="#about">
            About <span>01</span>
          </a>

          <a href="#projects">
            Projects <span>02</span>
          </a>

          <a href="#skills">
            Stack <span>03</span>
          </a>

          <a href="#contact">
            Let's talk <span>04</span>
          </a>
        </div>
      </details>
    </nav>
  );
}

/* =========================================
   HERO
========================================= */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-topline">
        <span>PORTFOLIO / 2026</span>
        <span>INDEPENDENT DEVELOPER</span>
      </div>

      <div className="hero-content">
        <div className="hero-intro">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <h1>
            Human First
            <br />
            <span>Building with intelligence.</span>
          </h1>

          <p className="hero-description">
            Saya Ilyas saputra seseorang yang sedang berkembang di dunia front-end
            development, membangun pengalaman digital melalui kode, kreativitas,
            dan rasa ingin tahu.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <span>↗</span>
            </a>

            <a href="#about" className="button-text">
              More about me ↓
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-grid"></div>

          {/* Lingkaran orbit dan robot */}
          <div className="orbit orbit-one" aria-hidden="true"></div>
          <div className="orbit orbit-two" aria-hidden="true"></div>
          <div className="orbit orbit-three" aria-hidden="true"></div>

          {/* Foto profil */}
          <div className="visual-core">
            <img src={joe} alt="Foto profil Ilyas Saputra" />

            <span className="core-caption">DIGITAL / 01</span>
          </div>

          <span className="visual-coordinate coordinate-top">06°42' S</span>

          <span className="visual-coordinate coordinate-bottom">108°33' E</span>

          <span className="visual-index">FIG. 001</span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>DESIGNING · DEVELOPING · LEARNING</span>
        <a href="#about">SCROLL TO DISCOVER ↓</a>
      </div>
    </section>
  );
}

/* =========================================
   ABOUT
========================================= */

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-label">
        <span>01 / ABOUT</span>
        <span>THE PERSON BEHIND THE CODE</span>
      </div>

      <div className="about-content">
        <h2>
          Curious by nature.
          <br />
          <span>Driven by progress.</span>
        </h2>

        <div className="about-description">
          <p>
            Saya percaya teknologi bukan hanya tentang kode, tetapi tentang
            bagaimana kita menciptakan sesuatu yang mempermudah kehidupan
            manusia.
          </p>

          <p>
            Saat ini saya berfokus mempelajari front-end development, membangun
            website, memahami desain antarmuka, dan terus mengembangkan
            kemampuan melalui proyek nyata.
          </p>

          <p>
            Saya belum berhenti belajar. Setiap project adalah kesempatan untuk
            menjadi lebih baik dari sebelumnya.
          </p>
        </div>
      </div>

      <div className="about-footer">
        <div>
          <span className="small-label">CURRENT FOCUS</span>
          <p>Front-End Development</p>
        </div>

        <div>
          <span className="small-label">BASED IN</span>
          <p>Indonesia</p>
        </div>

        <div>
          <span className="small-label">MINDSET</span>
          <p>Always evolving.</p>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   PROJECTS
========================================= */

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-label">
        <span>02 / SELECTED WORKS</span>
        <span>THINGS I'VE BEEN BUILDING</span>
      </div>

      <div className="projects-heading">
        <h2>Selected projects.</h2>

        <p>
          Beberapa hal yang saya bangun,
          <br />
          pelajari, dan eksplorasi.
        </p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <span className="project-category">{project.category}</span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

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

/* =========================================
   SKILLS
========================================= */

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-label">
        <span>03 / TOOLKIT</span>
        <span>TECHNOLOGIES & SKILLS</span>
      </div>

      <div className="skills-content">
        <div className="skills-heading">
          <h2>
            Tools for
            <br />
            <span>making things.</span>
          </h2>

          <p>
            Teknologi yang sedang saya gunakan dan terus pelajari untuk
            membangun pengalaman web yang lebih baik.
          </p>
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

/* =========================================
   CONTACT
========================================= */

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-label">
        <span>04 / CONTACT</span>
        <span>LET'S CONNECT</span>
      </div>

      <div className="contact-content">
        <span className="contact-eyebrow">HAVE SOMETHING IN MIND?</span>

        <h2>
          Let's build
          <br />
          <span>something meaningful.</span>
        </h2>

        <a href="mailto:saputrailyas646@gmail.com" className="contact-button">
          Get in touch <span>↗</span>
        </a>
      </div>

      <div className="contact-bottom">
        <p>Open for opportunities, collaborations, and conversations.</p>

        <div className="social-links">
          <a
            href="https://github.com/saputrailyas646-png"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a href="mailto:saputrailyas646@gmail.com">Email ↗</a>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="brand">
        ILYAS<span>SAPUTRA</span>
      </a>

      <p>Designed & developed with curiosity.</p>

      <span>© 2026 ILYAS SAPUTRA</span>
    </footer>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
