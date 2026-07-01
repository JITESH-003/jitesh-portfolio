import { Reveal } from "@/components/motion";

export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title?: string;
}) {
  return (
    <div>
      <Reveal>
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {label}
          </span>
          <span className="font-mono text-xs text-muted">{index}</span>
        </div>
      </Reveal>
      {title && (
        <Reveal delay={0.05}>
          <h2 className="mt-8 max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            {title}
          </h2>
        </Reveal>
      )}
    </div>
  );
}
