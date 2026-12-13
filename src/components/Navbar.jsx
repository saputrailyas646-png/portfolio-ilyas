import "../css/navbar.css";

function Navbar({ t, language, setLanguage }) {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        ILYAS<span>SAPUTRA</span>
      </a>

      <button
        className="lang-toggle"
        onClick={() => setLanguage(language === "id" ? "en" : "id")}
      >
        {language === "id" ? "EN" : "ID"}
      </button>

      <details className="nav-menu">
        <summary className="menu-toggle" aria-label="Open navigation menu">
          <span className="menu-line"></span>
          <span className="menu-line"></span>
        </summary>

        <div className="nav-menu-panel">
          <a href="#about">
            {t.nav.about} <span>01</span>
          </a>

          <a href="#projects">
            {t.nav.projects} <span>02</span>
          </a>

          <a href="#skills">
            {t.nav.stack} <span>03</span>
          </a>

          <a href="#contact">
            {t.nav.contact} <span>04</span>
          </a>
          <a href="curiculum vitae">curiculum vite 
            <span>05</span>
          </a>
        </div>
      </details>
    </nav>
  );
}

export default Navbar;
