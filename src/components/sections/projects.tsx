"use client";

import { motion } from "motion/react";

import { otherProjects, projects } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { ProjectShowcase } from "@/components/project-showcase";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TechIcon } from "@/components/tech-icon";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28 sm:py-32">
      <RevealGroup className="max-w-3xl">
        <RevealItem>
          <span className="font-mono text-sm text-primary">02 / Work</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Selected work.
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            {projects.length} live products — from a luxury car-detailing studio,
            a 3D bookstore and a charity CRM to fintech portals, an AI-agent
            cockpit and a nine-branch restaurant chain. Hover a screen to tilt
            it, or open the live site.
          </p>
        </RevealItem>
      </RevealGroup>

      <div className="mt-24 flex flex-col gap-36 lg:gap-48">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.slug} project={project} index={index} />
        ))}
      </div>

      <RevealGroup className="mt-40">
        <RevealItem>
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              More projects
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              Earlier client work
            </span>
          </div>
        </RevealItem>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {otherProjects.map((project) => (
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
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.category} · {project.period}
                    </span>
                    <h4 className="text-lg font-semibold transition-colors group-hover:text-primary">
                      {project.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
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
