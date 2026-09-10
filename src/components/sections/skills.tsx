"use client";

import { motion } from "motion/react";

import { skillGroups } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Card, CardContent } from "@/components/ui/card";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-28 sm:py-32"
    >
      <RevealGroup>
        <RevealItem>
          <span className="font-mono text-sm text-primary">02 / Skills</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Tools I reach for every day.
          </h2>
        </RevealItem>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <RevealItem key={group.category}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <h3 className="text-sm font-semibold text-muted-foreground">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        data-cursor-hover
                        whileHover={{ y: -3, scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="cursor-default rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium sm:text-sm"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
