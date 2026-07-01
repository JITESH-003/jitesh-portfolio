import { AnimatedText, Magnetic, Reveal } from "@/components/motion";
import { person } from "@/lib/site";

const socials = [
  { label: "LinkedIn", href: person.linkedin },
  { label: "GitHub", href: person.github },
  { label: "Phone", href: `tel:${person.phone.replace(/\s/g, "")}` },
];

export function Contact() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-line px-5 pb-12 pt-28 sm:px-8 sm:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          Contact — 06
        </p>

        <h2 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">
          <AnimatedText text="Let's build something that ships." />
        </h2>

        <div className="mt-14">
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${person.email}`}
              className="group inline-block break-words font-display text-[clamp(1.75rem,6vw,4.5rem)] font-medium tracking-tight transition-colors duration-300 hover:text-accent"
            >
              {person.email}
              <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          </Magnetic>
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
              >
                {social.label}
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center">
          <span>© 2026 {person.name}</span>
          <span>{person.location}</span>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
