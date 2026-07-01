import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/lib/site";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading index="05" label="Education" />

      <div className="mt-14 grid gap-y-8 border-t border-line pt-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-4">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {education.period}
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {education.detail}
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal>
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {education.school}
            </h3>
            <p className="mt-2 text-lg text-muted">{education.degree}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Relevant coursework
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
