import "../assets/styles/global.css";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";


import { useState } from "react";
import translations from "../data/translations";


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
