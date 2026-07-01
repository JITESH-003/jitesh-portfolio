import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { projects, type Project } from "@/lib/site";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal>
      <article className="group grid gap-y-8 border-t border-line py-14 md:grid-cols-12 md:gap-x-8">
        <div className="hidden font-mono text-sm text-muted md:col-span-1 md:block">
          {number}
        </div>

        <div className="md:col-span-7">
          <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <span>{project.period}</span>
            {project.live && (
              <span className="flex items-center gap-1.5 text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Live
              </span>
            )}
          </div>

          <div className="mt-4">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-start gap-3"
              >
                <span className="font-display text-5xl font-semibold tracking-tight transition-colors duration-300 group-hover/link:text-accent sm:text-7xl">
                  {project.name}
                </span>
                <span className="mt-3 text-2xl transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1">
                  ↗
                </span>
              </a>
            ) : (
              <span className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">
                {project.name}
              </span>
            )}
            <p className="mt-3 text-xl text-muted">{project.tagline}</p>
          </div>

          <ul className="mt-8 space-y-5">
            {project.points.map((point, i) => (
              <li
                key={i}
                className="flex gap-4 text-base leading-relaxed text-foreground/85"
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 md:pl-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Stack
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group/visit mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent"
            >
              Visit live site
              <span className="transition-transform duration-300 group-hover/visit:translate-x-1">
                →
              </span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36"
    >
      <SectionHeading
        index="03"
        label="Selected Projects"
        title="Things I've built end to end."
      />
      <div className="mt-16">
        {projects.map((project, index) => (
          <ProjectRow key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
