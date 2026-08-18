import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>

      <section id="home">
        <Hero />
      </section>

      <Marquee />

      <section id="about">
        <About />
      </section>

      <section id="education">
        <Education />
      </section>

      <section id="resume">
        <Resume />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>

    </main>
  );
}