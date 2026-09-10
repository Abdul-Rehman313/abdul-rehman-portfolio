"use client";

import * as React from "react";
import { useInView } from "motion/react";
import { cn } from "cn";

import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

const DEFAULT_SCRAMBLE_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_\\/[]{}=+*^?#01";

export interface DecryptTextProps
  extends Omit<React.ComponentPropsWithoutRef<"span">, "children"> {
  /** The final text to reveal. */
  text: string;
  /** Element to render as. Defaults to "span". */
  as?: React.ElementType;
  /** Visual style preset. */
  variant?: "display" | "terminal";
  /** What starts the decrypt animation. */
  trigger?: "mount" | "view" | "hover";
  /** Milliseconds between scramble ticks. */
  speed?: number;
  /** Characters used while scrambling. */
  scrambleChars?: string;
  /** Delay in ms before the animation starts. */
  delay?: number;
  /** Show a blinking terminal cursor while/after animating (terminal variant only). */
  showCursor?: boolean;
}

export function DecryptText({
  text,
  as: Tag = "span",
  variant = "display",
  trigger = "mount",
  speed = 32,
  scrambleChars = DEFAULT_SCRAMBLE_CHARS,
  delay = 0,
  showCursor = true,
  className,
  ...props
}: DecryptTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = React.useRef<HTMLElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });
  const [hovered, setHovered] = React.useState(false);
  const [display, setDisplay] = React.useState(() =>
    prefersReducedMotion ? text : text.replace(/\S/g, "•")
  );
  const [done, setDone] = React.useState(prefersReducedMotion);

  const shouldStart =
    trigger === "mount" ||
    (trigger === "view" && isInView) ||
    (trigger === "hover" && hovered);

  React.useEffect(() => {
    if (prefersReducedMotion || !shouldStart) return;

    let tickTimeout: ReturnType<typeof setTimeout>;
    let frame = 0;
    const totalFrames = Math.max(text.length * 3, 12);

    function tick() {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealCount) return char;
          return scrambleChars[
            Math.floor(Math.random() * scrambleChars.length)
          ];
        })
        .join("");

      if (revealCount >= text.length) {
        setDisplay(text);
        setDone(true);
        return;
      }

      setDisplay(next);
      tickTimeout = setTimeout(tick, speed);
    }

    const startTimeout = setTimeout(tick, delay);
    return () => {
      clearTimeout(startTimeout);
      clearTimeout(tickTimeout);
    };
  }, [shouldStart, prefersReducedMotion, text, speed, scrambleChars, delay]);

  return (
    <Tag
      ref={containerRef as React.Ref<HTMLElement>}
      onMouseEnter={trigger === "hover" ? () => setHovered(true) : undefined}
      className={cn(
        variant === "terminal" && "font-mono",
        "inline-flex items-center",
        className
      )}
      {...props}
    >
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
      {variant === "terminal" && showCursor && !done && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.9em] w-[0.5em] animate-pulse bg-current align-middle"
        />
      )}
    </Tag>
  );
}
