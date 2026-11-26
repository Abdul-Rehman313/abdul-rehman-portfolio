"use client";

import { ArrowDown, Mail } from "lucide-react";
import { motion } from "motion/react";

import { personalInfo } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { TechIcon, techStyle } from "@/components/tech-icon";
import { DecryptText } from "@/components/ui/decrypt-text";
import { Magnetic } from "@/components/magnetic-button";
import { Button } from "@/components/ui/button";
import { useLenis } from "@/components/smooth-scroll-provider";

export function Hero() {
  const lenis = useLenis();
  const prefersReducedMotion = usePrefersReducedMotion();

  function scrollTo(href: string) {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -72 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklch,var(--primary),transparent_88%),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border),transparent_40%)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border),transparent_40%)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]"
      />

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-col items-center gap-1 rounded-xl border border-border/70 bg-card/60 px-5 py-3 font-mono text-xs text-muted-foreground shadow-sm backdrop-blur-sm sm:text-sm"
      >
        <DecryptText
          text="$ whoami"
          variant="terminal"
          trigger="mount"
          speed={28}
          className="text-foreground/80"
        />
        <DecryptText
          text={`> ${personalInfo.name} — ${personalInfo.role}`}
          variant="terminal"
          trigger="mount"
          delay={650}
          speed={18}
          className="text-primary"
        />
      </motion.div>

      <DecryptText
        as="h1"
        text={personalInfo.name.toUpperCase()}
        variant="display"
        trigger="mount"
        delay={150}
        speed={40}
        className="text-balance text-center text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl"
      />

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-2"
      >
        {personalInfo.roleTags.map((tag) => (
          <span
            key={tag}
            style={techStyle(tag)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground sm:text-sm"
          >
            <TechIcon name={tag} className="size-3.5 text-(--brand,currentColor)" />
            {tag}
          </span>
        ))}
      </motion.div>

      <motion.p
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.25 }}
        className="mt-6 max-w-2xl text-balance text-center text-muted-foreground"
      >
        Building fast, pixel-perfect, production-grade web apps with React,
        Next.js and NestJS — for clients across the US and beyond.
      </motion.p>

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-4"
      >
        <Magnetic>
          <Button
            size="lg"
            data-cursor-hover
            onClick={() => scrollTo("#projects")}
          >
            View Projects
          </Button>
        </Magnetic>
        <Magnetic>
          <Button
            size="lg"
            variant="outline"
            data-cursor-hover
            onClick={() => scrollTo("#contact")}
          >
            <Mail className="size-4" /> Get in touch
          </Button>
        </Magnetic>
        <div className="flex items-center gap-1">
          <Magnetic>
            <Button variant="ghost" size="icon" asChild data-cursor-hover>
              <a href={personalInfo.github} target="_blank" rel="noreferrer">
                <GithubIcon className="size-4" />
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button variant="ghost" size="icon" asChild data-cursor-hover>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon className="size-4" />
              </a>
            </Button>
          </Magnetic>
        </div>
      </motion.div>

      <motion.button
        aria-label="Scroll to about section"
        data-cursor-hover
        onClick={() => scrollTo("#about")}
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: 1, y: [0, 8, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { opacity: { delay: 1.6, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" } }
        }
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="size-4" />
      </motion.button>
    </section>
  );
}
