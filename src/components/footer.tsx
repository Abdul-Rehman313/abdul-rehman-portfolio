"use client";

import type { MouseEvent } from "react";
import { motion, type Variants } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { siWhatsapp } from "simple-icons";

import { navLinks, personalInfo, projects } from "@/lib/data";
import { useLenis } from "@/components/smooth-scroll-provider";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Magnetic } from "@/components/magnetic-button";
import { Button } from "@/components/ui/button";

const whatsappHref = `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`;
const wordmark = personalInfo.name.toUpperCase();

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

const socials = [
  { label: "GitHub", href: personalInfo.github, icon: GithubIcon },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: LinkedinIcon },
  { label: "WhatsApp", href: whatsappHref, icon: WhatsappIcon },
  { label: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
];

const letterVariants: Variants = {
  hidden: { y: "60%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: { delay: i * 0.04, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
};

function Wordmark() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className="relative select-none pt-10">
      <div className="pointer-events-none absolute inset-x-[10%] bottom-0 h-1/2 rounded-full bg-primary opacity-30 blur-[100px]" />

      <motion.p
        initial={prefersReducedMotion ? undefined : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={{ once: true, margin: "-40px" }}
        className="relative flex justify-center whitespace-nowrap text-[11.6vw] font-black leading-[0.8] tracking-tighter text-foreground"
      >
        {wordmark.split("").map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariants}
            className="inline-block"
          >
            {char === " " ? " " : char}
          </motion.span>
        ))}
      </motion.p>

      <div className="relative h-[5.8vw] overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <p className="flex -scale-y-100 justify-center whitespace-nowrap bg-gradient-to-t from-primary to-primary/0 bg-clip-text text-[11.6vw] font-black leading-[0.8] tracking-tighter text-transparent opacity-70">
          {wordmark}
        </p>
      </div>
    </div>
  );
}

export function Footer() {
  const lenis = useLenis();

  function scrollToHref(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -72 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToTop() {
    const target = document.querySelector("#home");
    if (lenis && target) lenis.scrollTo(target as HTMLElement);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-12 px-6 pt-20 lg:grid-cols-12 lg:gap-12">
        <div className="col-span-2 lg:col-span-4">
          <a
            href="#home"
            data-cursor-hover
            onClick={(event) => scrollToHref(event, "#home")}
            className="font-mono text-2xl font-bold tracking-tight"
          >
            {personalInfo.name}
            <span className="text-primary">.</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {personalInfo.role} building fast, pixel-perfect products with
            React, Next.js and NestJS for US and international clients.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((social) => (
              <Magnetic key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={social.label}
                  data-cursor-hover
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              </Magnetic>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            @{personalInfo.githubHandle.split("/").pop()}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Explore
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor-hover
                  onClick={(event) => scrollToHref(event, link.href)}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Selected work
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {project.title}
                  <ArrowUpRight className="size-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Get in touch
          </h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={`mailto:${personalInfo.email}`}
                data-cursor-hover
                className="inline-flex items-center gap-2 break-all text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="size-4 shrink-0" />
                {personalInfo.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
                data-cursor-hover
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="size-4 shrink-0" />
                {personalInfo.phone}
              </a>
            </li>
          </ul>

          <div className="mt-6 rounded-2xl border border-border bg-card/60 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Open to work
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Available for full-time roles and freelance projects. Drop me a
              line and let&apos;s talk about what you&apos;re building.
            </p>
          </div>
        </div>
      </div>

      <Wordmark />

      <div className="relative border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <p>Designed &amp; built by {personalInfo.name}</p>
            <Magnetic>
              <Button
                variant="outline"
                size="icon"
                aria-label="Back to top"
                data-cursor-hover
                onClick={scrollToTop}
                className="rounded-full"
              >
                <ArrowUp className="size-4" />
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
