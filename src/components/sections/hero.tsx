"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AnimatedText, Magnetic } from "@/components/motion";
import { hero } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-center px-5 pb-20 pt-28 sm:px-8"
    >
      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 font-mono text-xs uppercase tracking-[0.22em] text-muted"
        >
          <span>{hero.kicker}</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available — 2026
          </span>
        </motion.div>

        <h1 className="mt-8 font-display font-semibold leading-[0.85] tracking-tight text-[clamp(3.75rem,14vw,12.5rem)]">
          <span className="block">
            <AnimatedText text="Jitesh" />
          </span>
          <span className="block">
            <AnimatedText text="Ahuja" delay={0.12} />
            <span className="text-accent">.</span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-balance text-lg leading-relaxed text-muted sm:text-xl">
            {hero.headline}
          </p>

          <div className="flex shrink-0 items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Selected work
                <span aria-hidden>↓</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto flex max-w-6xl justify-center px-8 sm:justify-start"
      >
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-8 w-px bg-line"
          />
        </div>
      </motion.div>
    </section>
  );
}
