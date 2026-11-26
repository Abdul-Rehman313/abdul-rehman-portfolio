import { marqueeTech } from "@/lib/data";
import { TechIcon, techStyle } from "@/components/tech-icon";

const half = Math.ceil(marqueeTech.length / 2);
const rows = [marqueeTech.slice(0, half), marqueeTech.slice(half)];

function MarqueeRow({
  items,
  reverse,
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  return (
    <div className="marquee flex overflow-hidden">
      <div className="marquee-track" data-reverse={reverse || undefined}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className="marquee-copy flex shrink-0 items-center gap-3 pr-3"
          >
            {items.map((item) => (
              <li
                key={item}
                style={techStyle(item)}
                className="group flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-card/60 px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-base"
              >
                <TechIcon
                  name={item}
                  className="size-4 transition-colors group-hover:text-(--brand,var(--primary)) sm:size-5"
                />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative flex flex-col gap-3 border-y border-border/60 py-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <MarqueeRow items={rows[0]} />
      <MarqueeRow items={rows[1]} reverse />
    </section>
  );
}
