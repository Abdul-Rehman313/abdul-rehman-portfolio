"use client";

import { motion } from "motion/react";

import { projects } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28 sm:py-32">
      <RevealGroup>
        <RevealItem>
          <span className="font-mono text-sm text-primary">03 / Projects</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Things I&apos;ve shipped.
          </h2>
        </RevealItem>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <RevealItem key={project.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="h-full"
              >
                <Card
                  data-cursor-hover
                  className="group h-full transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5 hover:ring-primary/30"
                >
                  <CardContent className="flex h-full flex-col gap-4 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 whitespace-nowrap font-mono text-xs text-muted-foreground">
                        {project.period}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
