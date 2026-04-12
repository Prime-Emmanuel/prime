import Hero from "@/components/Hero";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Trust from "@/components/Trust";
import Pricing from "@/components/Pricing";
import VideoSection from "@/components/VideoSection";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Services />
      <Projects />
      <Trust />
      <Pricing />
      <VideoSection />
      <Skills />
      <Contact />
    </>
  );
}
