"use client";

import dynamic from "next/dynamic";

export const LazyCursor = dynamic(
  () => import("@/components/custom-cursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);
