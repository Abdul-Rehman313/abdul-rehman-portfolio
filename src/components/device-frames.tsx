import type { ReactNode } from "react";
import { Lock } from "lucide-react";

import { cn } from "@/lib/utils";

export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  const host = new URL(url).host.replace(/^www\./, "");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/70 bg-card shadow-2xl shadow-black/30 dark:shadow-black/60",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-border/60 bg-muted/70 px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-[65%] flex-1 items-center justify-center gap-1.5 rounded-md bg-background/80 px-3 py-1 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{host}</span>
        </div>
        <div className="w-10 shrink-0" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[1.7rem] bg-neutral-900 p-[5px] shadow-2xl shadow-black/50 ring-1 ring-white/10",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[9px] z-10 h-[9px] w-[34%] -translate-x-1/2 rounded-full bg-neutral-900"
      />
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.4rem] bg-neutral-950">
        {children}
      </div>
    </div>
  );
}
