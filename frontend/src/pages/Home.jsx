import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import Credibility from "../components/Credibility";
import About from "../components/About";
import SkillsEcosystem from "../components/SkillsEcosystem";
import TechConstellation from "../components/TechConstellation";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Leadership from "../components/Leadership";
import HowIBuild from "../components/HowIBuild";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import AIAssistant from "../components/AIAssistant";
import { api } from "../lib/api";

export default function Home({ profile }) {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    api
      .get("/skills")
      .then(({ data }) => setSkills(data.skills || []))
      .catch(() => {});
  }, []);

  return (
    <main id="home">
      <Hero profile={profile} />
      <Credibility />
      <About profile={profile} />
      <SkillsEcosystem skills={skills} />
      <TechConstellation />
      <Projects />
      <Experience />
      <Leadership />
      <HowIBuild />
      <Contact profile={profile} />
      <Footer profile={profile} />
      <AIAssistant />
    </main>
  );
}
