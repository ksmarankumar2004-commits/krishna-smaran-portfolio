import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { BeyondCode } from "@/components/BeyondCode";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Expertise } from "@/components/Expertise";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Preloader } from "@/components/Preloader";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Research />
        <Achievements />
        <BeyondCode />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
