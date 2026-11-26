"use client";

import { useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Box, LayoutDashboard, Plug, Sparkles } from "lucide-react";

import { services } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { RevealGroup, RevealItem } from "@/components/reveal";

const icons = {
  layout: LayoutDashboard,
  sparkles: Sparkles,
  box: Box,
  plug: Plug,
} as const;

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 30 });
  const springY = useSpring(y, { stiffness: 250, damping: 30 });
  const Icon = icons[service.icon];

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - 160);
    y.set(event.clientY - rect.top - 160);
  }

  return (
    <motion.div
      data-cursor-hover
      onMouseMove={prefersReducedMotion ? undefined : handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7"
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: springX, y: springY }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute left-0 top-0 size-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary),transparent_85%),transparent_70%)]"
        />
      )}

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Icon className="size-5" />
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>
        <p className="mt-auto pt-6 font-mono text-xs text-muted-foreground">
          Seen in:{" "}
          <span className="text-foreground">{service.examples.join(" · ")}</span>
        </p>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28 sm:py-32">
      <RevealGroup>
        <RevealItem>
          <span className="font-mono text-sm text-primary">03 / Services</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            What I can build for you.
          </h2>
        </RevealItem>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <RevealItem key={service.title}>
              <ServiceCard service={service} index={index} />
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
