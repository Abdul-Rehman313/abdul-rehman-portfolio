"use client";

import { ArrowUp } from "lucide-react";

import { personalInfo } from "@/lib/data";
import { useLenis } from "@/components/smooth-scroll-provider";
import { Magnetic } from "@/components/magnetic-button";
import { Button } from "@/components/ui/button";

export function Footer() {
  const lenis = useLenis();

  function scrollToTop() {
    const target = document.querySelector("#home");
    if (lenis && target) lenis.scrollTo(target as HTMLElement);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js
          &amp; Motion.
        </p>
        <Magnetic>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Back to top"
            data-cursor-hover
            onClick={scrollToTop}
          >
            <ArrowUp className="size-4" />
          </Button>
        </Magnetic>
      </div>
    </footer>
  );
}
