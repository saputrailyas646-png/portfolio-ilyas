import "../css/contact.css"

function Contact({ t }) {
  return (
    <section className="contact section" id="contact">
      <div className="section-label">
        <span>{t.contact.label}</span>
        <span>{t.contact.tagline}</span>
      </div>

      <div className="contact-content">
        <span className="contact-eyebrow">{t.contact.eyebrow}</span>

        <h2>
          {t.contact.title1}
          <br />
          <span>{t.contact.title2}</span>
        </h2>

        <a href="mailto:saputrailyas646@gmail.com" className="contact-button">
          {t.contact.button} <span>↗</span>
        </a>
      </div>

      <div className="contact-bottom">
        <p>{t.contact.note}</p>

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

export default Contact;
