import Reveal from "./Reveal";

import "../css/about.css";
function About({ t }) {
  return (
    <Reveal>
      <section className="about section" id="about">
        <div className="section-label">
          <span>{t.about.label}</span>
          <span>{t.about.tagline}</span>
        </div>

        <div className="about-content">
          <h2>
            {t.about.title1}
            <br />
            <span>{t.about.title2}</span>
          </h2>

          <div className="about-description">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
        </div>

        <div className="about-footer">
          <div>
            <span className="small-label">{t.about.focusLabel}</span>
            <p>{t.about.focus}</p>
          </div>

          <div>
            <span className="small-label">{t.about.basedLabel}</span>
            <p>{t.about.based}</p>
          </div>

          <div>
            <span className="small-label">{t.about.mindsetLabel}</span>
            <p>{t.about.mindset}</p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default About;
