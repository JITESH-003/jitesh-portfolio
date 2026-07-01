import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { about } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading index="01" label="About" />

      <div className="mt-14 grid gap-y-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              What I do
            </p>
          </Reveal>
        </div>
        <div className="space-y-8 md:col-span-8">
          <Reveal>
            <p className="font-display text-3xl leading-[1.25] tracking-tight sm:text-[2.75rem]">
              {about[0]}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{about[1]}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
