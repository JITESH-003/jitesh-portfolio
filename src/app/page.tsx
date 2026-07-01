import { Marquee } from "@/components/motion";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { SiteNav } from "@/components/site-nav";
import { marqueeWords } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Experience />
        <div className="border-y border-line py-8">
          <Marquee items={marqueeWords} />
        </div>
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
