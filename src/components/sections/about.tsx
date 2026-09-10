"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { personalInfo, stats } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Card, CardContent } from "@/components/ui/card";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const duration = 1200;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }
    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, prefersReducedMotion]);

  return (
    <span className="text-4xl font-bold tabular-nums sm:text-5xl">
      {prefersReducedMotion ? value : count}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 sm:py-32">
      <RevealGroup className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div>
          <RevealItem>
            <span className="font-mono text-sm text-primary">01 / About</span>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A developer who cares about the details.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              {personalInfo.summary}
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealItem>
        </div>

        <RevealItem>
          <Card className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/10 blur-3xl"
            />
            <CardContent className="flex flex-col gap-5 p-6">
              <div className="flex items-center gap-4">
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.05 }}
                  className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/40 font-mono text-lg font-bold text-primary-foreground"
                >
                  {personalInfo.initials}
                </motion.div>
                <div>
                  <p className="font-semibold">{personalInfo.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {personalInfo.role}
                  </p>
                </div>
              </div>
              <div className="h-px w-full bg-border" />
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center justify-between">
                  <span>Focus</span>
                  <span className="text-foreground">
                    Frontend-first, full-stack capable
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Currently</span>
                  <span className="text-foreground">Geekybugs</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Open to</span>
                  <span className="text-foreground">Full-stack roles</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
