import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ParticlesBackground } from "@/components/ui/ParticlesBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-primary-glow/30 selection:text-white bg-background overflow-x-hidden">
      <CustomCursor />
      <ScrollProgress />
      <ParticlesBackground />
      <Navbar />

      <div className="relative z-10 flex flex-col gap-24 md:gap-32 w-full">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
