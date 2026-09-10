"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isActive, setIsActive] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 30, stiffness: 320, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 30, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("cursor-custom-active");

    function handleMove(event: MouseEvent) {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsActive(true);
      const target = event.target as HTMLElement | null;
      setIsPointer(!!target?.closest("a, button, [data-cursor-hover]"));
    }

    function handleLeaveWindow() {
      setIsActive(false);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeaveWindow);

    return () => {
      document.body.classList.remove("cursor-custom-active");
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleLeaveWindow
      );
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-100 hidden mix-blend-difference md:block"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        className="rounded-full bg-white"
        animate={{
          width: isPointer ? 44 : 14,
          height: isPointer ? 44 : 14,
          opacity: isActive ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </motion.div>
  );
}
