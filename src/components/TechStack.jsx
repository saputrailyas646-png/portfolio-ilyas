const base = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const techs = [
  { name: "HTML", icon: `${base}/html5/html5-original.svg` },
  { name: "CSS", icon: `${base}/css3/css3-original.svg` },
  { name: "JavaScript", icon: `${base}/javascript/javascript-original.svg` },
  { name: "React", icon: `${base}/react/react-original.svg` },
  { name: "Vite", icon: `${base}/vitejs/vitejs-original.svg` },
  { name: "Redux", icon: `${base}/redux/redux-original.svg` },
  { name: "Axios", icon: `${base}/axios/axios-plain.svg` },
  { name: "Node.js", icon: `${base}/nodejs/nodejs-original.svg` },
  { name: "Express", icon: `${base}/express/express-original.svg` },
  { name: "Next.js", icon: `${base}/nextjs/nextjs-original.svg` },
  { name: "MySQL", icon: `${base}/mysql/mysql-original.svg` },
  { name: "Git", icon: `${base}/git/git-original.svg` },
  { name: "GitHub", icon: `${base}/github/github-original.svg` },
  { name: "Postman", icon: `${base}/postman/postman-original.svg` },
  { name: "Vercel", icon: `${base}/vercel/vercel-original.svg` },
];

export default function TechStack() {
  const loop = [...techs, ...techs];

  return (
    <div className="tech-marquee">
      <div className="tech-track">
        {loop.map((tech, i) => (
          <div className="tech-item" key={i}>
            <img src={tech.icon} alt={tech.name} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
