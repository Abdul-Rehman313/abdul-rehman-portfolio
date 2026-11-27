import type { CSSProperties } from "react";
import {
  Boxes,
  Cloud,
  Code,
  Dog,
  Landmark,
  Link2,
  MonitorSmartphone,
  Smartphone,
  Sparkles,
  SunMoon,
  Waves,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import {
  siAnthropic,
  siAxios,
  siChakraui,
  siClaude,
  siCloudflare,
  siCss,
  siElectron,
  siEslint,
  siFirebase,
  siFormik,
  siGit,
  siGithub,
  siGoogle,
  siGooglemaps,
  siGsap,
  siHtml5,
  siJavascript,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPaypal,
  siPosthog,
  siPostgresql,
  siPython,
  siReact,
  siReactquery,
  siReactrouter,
  siRedux,
  siSentry,
  siShadcnui,
  siSharp,
  siSocketdotio,
  siStripe,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siWebgl,
  siWhatsapp,
  siXero,
  siZod,
  type SimpleIcon,
} from "simple-icons";

import { cn } from "@/lib/utils";

const brandIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML5: siHtml5,
  CSS3: siCss,
  NestJS: siNestjs,
  "Node.js": siNodedotjs,
  "Three.js": siThreedotjs,
  WebGL: siWebgl,
  "Tailwind CSS": siTailwindcss,
  "Chakra UI": siChakraui,
  "shadcn/ui": siShadcnui,
  "React Query": siReactquery,
  "React Router": siReactrouter,
  Formik: siFormik,
  Zod: siZod,
  Vite: siVite,
  Redux: siRedux,
  PostgreSQL: siPostgresql,
  Firebase: siFirebase,
  Vercel: siVercel,
  Electron: siElectron,
  Stripe: siStripe,
  PayPal: siPaypal,
  Xero: siXero,
  "Google Maps": siGooglemaps,
  "Google Maps API": siGooglemaps,
  "Google Sign-In": siGoogle,
  WhatsApp: siWhatsapp,
  PostHog: siPosthog,
  Sentry: siSentry,
  "Cloudflare Turnstile": siCloudflare,
  "Claude Agent SDK": siClaude,
  "Anthropic API": siAnthropic,
  "Git/GitHub": siGithub,
  "GitHub CLI": siGithub,
  Git: siGit,
  ESLint: siEslint,
  Python: siPython,
  "Socket.io": siSocketdotio,
  Axios: siAxios,
  GSAP: siGsap,
  sharp: siSharp,
};

const genericIcons: Record<string, LucideIcon> = {
  AWS: Cloud,
  Motion: Sparkles,
  Lenis: Waves,
  Zustand: Boxes,
  Husky: Dog,
  Plaid: Link2,
  GoCardless: Landmark,
  JazzCash: Smartphone,
  Easypaisa: Smartphone,
  "next-themes": SunMoon,
  "REST APIs": Webhook,
  "Responsive design": MonitorSmartphone,
};

function normalize(name: string) {
  return name.replace(/\s+\d+$/, "");
}

/** Brand hex for hover tints; skipped when too dark to read on midnight black. */
export function techBrandColor(name: string): string | undefined {
  const icon = brandIcons[normalize(name)];
  if (!icon) return undefined;
  const hex = icon.hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.18 ? undefined : `#${hex}`;
}

export function techStyle(name: string): CSSProperties | undefined {
  const color = techBrandColor(name);
  return color ? ({ "--brand": color } as CSSProperties) : undefined;
}

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const key = normalize(name);
  const icon = brandIcons[key];

  if (icon) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn("size-4 shrink-0", className)}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const Generic = genericIcons[key] ?? Code;
  return <Generic aria-hidden="true" className={cn("size-4 shrink-0", className)} />;
}
