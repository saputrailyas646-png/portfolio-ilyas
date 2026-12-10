import "../assets/styles/global.css";
import "../assets/styles/home.css";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";


import { useState } from "react";
import translations from "../data/translations";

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

function App() {
  // bahasa awal website: Indonesia
  const [language, setLanguage] = useState("id");
  const t = translations[language];
  return (
    <>
      <Navbar t={t} language={language} setLanguage={setLanguage} />{" "}
      <main>
        <Hero t={t} />
        <About t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}

export default App;
