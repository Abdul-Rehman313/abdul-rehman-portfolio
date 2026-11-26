"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { GraduationCap, Briefcase } from "lucide-react";

import { experience, education } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Card, CardContent } from "@/components/ui/card";

type TimelineEntry = {
  key: string;
  icon: "work" | "education";
  title: string;
  place: string;
  period: string;
  current?: boolean;
  bullets?: readonly string[];
};

const timeline: TimelineEntry[] = [
  ...experience.map((item) => ({
    key: item.role,
    icon: "work" as const,
    title: item.role,
    place: item.company,
    period: item.period,
    current: item.current,
    bullets: item.bullets,
  })),
  ...education.map((item) => ({
    key: item.degree,
    icon: "education" as const,
    title: item.degree,
    place: item.school,
    period: item.period,
  })),
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
  });
  const scaleY = useTransform(lineHeight, (value) => value);

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28 sm:py-32">
      <RevealGroup>
        <RevealItem>
          <span className="font-mono text-sm text-primary">05 / Experience</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Where I&apos;ve been.
          </h2>
        </RevealItem>
      </RevealGroup>

      <div ref={containerRef} className="relative mt-12">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border sm:left-[19px]" />
        {!prefersReducedMotion && (
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-[15px] top-2 bottom-2 w-px bg-primary sm:left-[19px]"
          />
        )}

        <RevealGroup className="flex flex-col gap-10">
          {timeline.map((entry) => (
            <RevealItem key={entry.key}>
              <div className="relative flex gap-6 pl-10 sm:pl-14">
                <span className="absolute left-0 flex size-8 items-center justify-center rounded-full border border-border bg-background text-primary sm:size-10">
                  {entry.icon === "work" ? (
                    <Briefcase className="size-4" />
                  ) : (
                    <GraduationCap className="size-4" />
                  )}
                </span>

                <Card className="w-full">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold">{entry.title}</h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-primary">
                      {entry.place}
                      {entry.current && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                          <span className="size-1.5 rounded-full bg-primary" />
                          Current
                        </span>
                      )}
                    </p>
                    {entry.bullets && (
                      <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
