import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/lib/site";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading index="04" label="Skills" title="The toolkit." />

      <div className="mt-16 border-t border-line">
        {skills.map((group) => (
          <Reveal key={group.label}>
            <div className="grid gap-y-4 border-b border-line py-8 md:grid-cols-12 md:gap-x-8">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:col-span-4">
                {group.label}
              </div>
              <div className="flex flex-wrap gap-x-7 gap-y-2 md:col-span-8">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="cursor-default font-display text-2xl tracking-tight transition-colors duration-200 hover:text-accent sm:text-3xl"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
