import Hero from "../app/components/Hero";
import Projects from "./components/projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
import About from "./components/About";

export default function Home (){
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}