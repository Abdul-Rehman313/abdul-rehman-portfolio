"use client";

import { Mail, Phone } from "lucide-react";

import { personalInfo } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic-button";
import { DecryptText } from "@/components/ui/decrypt-text";
import { Button } from "@/components/ui/button";

const links = [
  {
    label: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    label: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`,
    icon: Phone,
  },
  {
    label: personalInfo.githubHandle,
    href: personalInfo.github,
    icon: GithubIcon,
  },
  {
    label: personalInfo.linkedinHandle,
    href: personalInfo.linkedin,
    icon: LinkedinIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28 sm:py-36">
      <RevealGroup className="text-center">
        <RevealItem>
          <span className="font-mono text-sm text-primary">06 / Contact</span>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Let&apos;s build something great together.
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-muted-foreground">
            Have a project in mind, or just want to talk shop? My inbox is
            always open.
          </p>
        </RevealItem>

        <RevealItem>
          <div className="mt-8 flex justify-center">
            <Magnetic strength={0.25}>
              <Button size="lg" asChild data-cursor-hover>
                <a href={`mailto:${personalInfo.email}`}>
                  <DecryptText
                    text={personalInfo.email}
                    variant="terminal"
                    trigger="hover"
                    showCursor={false}
                    speed={20}
                  />
                </a>
              </Button>
            </Magnetic>
          </div>
        </RevealItem>

        <RevealItem>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {links.map((link) => (
              <Magnetic key={link.label}>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  data-cursor-hover
                  className="gap-2"
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <link.icon className="size-3.5" />
                    {link.label}
                  </a>
                </Button>
              </Magnetic>
            ))}
          </div>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
