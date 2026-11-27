"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { BrowserFrame, PhoneFrame } from "@/components/device-frames";
import { Magnetic } from "@/components/magnetic-button";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechIcon } from "@/components/tech-icon";

export function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const reversed = index % 2 === 1;

  const shots = project.images.gallery ?? [
    { label: "Home", src: project.images.desktop },
    ...(project.images.section
      ? [{ label: "Inside", src: project.images.section }]
      : []),
  ];
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 1.05, 0.75]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 18 });

  function handleTilt(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 7);
    tiltX.set(-py * 7);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={ref}
      aria-labelledby={`project-${project.slug}`}
      className="grid items-center gap-24 lg:grid-cols-12 lg:gap-16"
    >
      <div
        className={cn(
          "relative min-w-0 lg:col-span-7",
          reversed && "lg:order-2"
        )}
      >
        <motion.div
          aria-hidden="true"
          style={{ scale: prefersReducedMotion ? 1 : glowScale }}
          className="pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-primary opacity-20 blur-[90px] dark:opacity-30"
        />

        <motion.div style={prefersReducedMotion ? undefined : { y: frameY }}>
          <div style={{ perspective: 1400 }}>
            <motion.div
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
            >
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                aria-label={`Open ${project.title} live site`}
                className="group block"
              >
                <BrowserFrame url={project.url}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={shots[active].src}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={shots[active].src}
                          alt={`${project.title} — ${shots[active].label.toLowerCase()} screen`}
                          fill
                          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-900">
                        Visit live site <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </BrowserFrame>
              </a>
            </motion.div>
          </div>
        </motion.div>

        {project.images.mobile && (
          <motion.div
            style={prefersReducedMotion ? undefined : { y: phoneY }}
            className={cn(
              "absolute -bottom-10 w-[22%] min-w-[92px] max-w-[170px]",
              reversed ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6"
            )}
          >
            <PhoneFrame>
              <Image
                src={project.images.mobile}
                alt={`${project.title} on mobile`}
                fill
                sizes="170px"
                className="object-cover object-top"
              />
            </PhoneFrame>
          </motion.div>
        )}

        {shots.length > 1 && (
          <div
            role="tablist"
            aria-label={`${project.title} screenshots`}
            className={cn(
              "mt-5 flex gap-2",
              reversed ? "justify-end" : "justify-start"
            )}
          >
            {shots.map((shot, shotIndex) => (
              <button
                key={shot.src}
                role="tab"
                aria-selected={active === shotIndex}
                data-cursor-hover
                onClick={() => setActive(shotIndex)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active === shotIndex
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active === shotIndex && (
                  <motion.span
                    layoutId={`shot-pill-${project.slug}`}
                    className="absolute inset-0 rounded-full border border-border bg-muted"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{shot.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <RevealGroup className={cn("min-w-0 lg:col-span-5", reversed && "lg:order-1")}>
        <RevealItem>
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-5xl font-bold text-transparent sm:text-6xl"
              style={{ WebkitTextStroke: "1.5px var(--primary)" }}
              aria-hidden="true"
            >
              {number}
            </span>
            <span className="h-px min-w-6 flex-1 bg-border" />
            <span className="min-w-0 text-right font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {project.category}
            </span>
          </div>
        </RevealItem>

        <RevealItem>
          <h3
            id={`project-${project.slug}`}
            className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-lg text-muted-foreground">{project.tagline}</p>
        </RevealItem>

        {(project.role || project.period) && (
          <RevealItem>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
              {project.role && (
                <span className="rounded-full border border-border px-2.5 py-1">
                  {project.role}
                </span>
              )}
              {project.period && (
                <span className="rounded-full border border-border px-2.5 py-1">
                  {project.period}
                </span>
              )}
            </div>
          </RevealItem>
        )}

        <RevealItem>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </RevealItem>

        <RevealItem>
          <ul className="mt-6 flex flex-col gap-3 text-sm">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3" />
                </span>
                <span className="text-foreground/85">{highlight}</span>
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="h-6 gap-1.5 px-2.5 font-normal"
              >
                <TechIcon name={tech} />
                {tech}
              </Badge>
            ))}
          </div>
        </RevealItem>

        <RevealItem>
          <div className="mt-8">
            <Magnetic>
              <Button asChild size="lg" data-cursor-hover className="gap-2 px-4">
                <a href={project.url} target="_blank" rel="noreferrer">
                  Visit live site <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </Magnetic>
          </div>
        </RevealItem>
      </RevealGroup>
    </article>
  );
}
