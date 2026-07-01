import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/site";

export function Experience() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading index="02" label="Experience" title="Where I've shipped." />

      <div className="mt-20 flex flex-col">
        {experience.map((job) => (
          <div
            key={job.company}
            className="grid gap-y-6 border-t border-line py-12 md:grid-cols-12 md:gap-x-8"
          >
            <div className="md:col-span-4">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {job.period}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {job.location}
                </p>
              </Reveal>
            </div>

            <div className="md:col-span-8">
              <Reveal>
                <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {job.company}
                </h3>
                <p className="mt-1 text-lg text-muted">{job.role}</p>
              </Reveal>

              <ul className="mt-8 space-y-5">
                {job.points.map((point, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <li className="flex gap-4 text-base leading-relaxed text-foreground/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
