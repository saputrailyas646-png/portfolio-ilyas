import { useState } from "react";
import TechStack from "./TechStack";
import DocsButton from "./DocsButton";

import joe from "../joe.jpg";
import "../css/hero.css";


const motivationDocs = {
  folder: "/motivation",
  pages: 6,
  pdf: "/motivation/motivation-letter.pdf",
  portrait: true,
};

function Hero({ t }) {
const [zoomed, setZoomed] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-intro">
          <div className="availability">
            <span className="status-dot"></span>
            {t.hero.available}
          </div>

          <h1>
            {t.hero.title1}
            <br />
            <span>{t.hero.title2}</span>
          </h1>

          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              {t.hero.explore} <span>↗</span>
            </a>

            <a href="#about" className="button-text">
              {t.hero.about}
            </a>

            <DocsButton
              docs={motivationDocs}
              label={
                <>
                  Motivation Letter <span>↗</span>
                </>
              }
              className="button-outline"
              title="Motivation Letter"
            />
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-grid"></div>

          {/* Lingkaran orbit */}
          <div className="orbit orbit-one" aria-hidden="true"></div>
          <div className="orbit orbit-two" aria-hidden="true"></div>
          <div className="orbit orbit-three" aria-hidden="true"></div>

          {/* Foto profil */}
          <div className="visual-core" onClick={() => setZoomed(true)}>
            {" "}
            <img src={joe} alt="Foto profil Ilyas Saputra" />
            <span className="core-caption">DIGITAL / 01</span>
          </div>

          <span className="visual-coordinate coordinate-top">06°42' S</span>

          <span className="visual-coordinate coordinate-bottom">108°33' E</span>

          <span className="visual-index">FIG. 001</span>
        </div>
      </div>
      <TechStack />

      <div className="hero-bottom">
        <span>DESIGNING · DEVELOPING · LEARNING</span>
        <a href="#about">SCROLL TO DISCOVER ↓</a>
      </div>
      {zoomed && (
        <div className="photo-overlay" onClick={() => setZoomed(false)}>
          <img
            className="photo-zoomed"
            src={joe}
            alt="Foto profil Ilyas Saputra"
          />
        </div>
      )}
    </section>
  );
}

export default Hero;
