import DocsButton from "./DocsButton";

function ProjectCard({
  index,
  number,
  name,
  category,
  tags,
  color,
  image,
  demo,
  github,
  docs,
  subtitle,
  description,
  features = [],
  featuresLabel,
  demoLabel,
  docsLabel,
}) {
  return (
    <article className="stack-card" style={{ "--i": index, background: color }}>
      <div className="stack-media">
        {image ? <img src={image} alt={name} /> : <span>{number}</span>}
      </div>

      <div className="stack-info">
        <span className="stack-badge">
          <i></i>
          {category}
        </span>

        <h3>{name}</h3>
        <p className="stack-subtitle">{subtitle}</p>
        <p className="stack-desc">{description}</p>

        <span className="stack-features-label">{featuresLabel}</span>
        <ul className="stack-features">
          {features.map((feature) => (
            <li key={feature}>
              <b>✓</b>
              {feature}
            </li>
          ))}
        </ul>

        <div className="stack-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="stack-buttons">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="stack-btn stack-btn-fill"
            >
              {demoLabel} ↗
            </a>
          )}
          {docs && <DocsButton docs={docs} label={docsLabel} />}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="stack-btn"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
