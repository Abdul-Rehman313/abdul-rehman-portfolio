import { personalInfo, projects } from "@/lib/data";

// Vercel injects the project's shortest production domain at build time.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = productionHost
  ? `https://${productionHost}`
  : "http://localhost:3000";

export const siteTitle = `${personalInfo.name} — ${personalInfo.role}`;

export const siteDescription = `Abdul Rehman is a Full-Stack JavaScript Developer building fast, pixel-perfect web apps with React, Next.js and NestJS. Explore ${projects.length} live products, skills and experience.`;

export const siteKeywords = [
  "Abdul Rehman",
  "Full-Stack JavaScript Developer",
  "Full-Stack Developer Pakistan",
  "React Developer",
  "Next.js Developer",
  "NestJS Developer",
  "Node.js Developer",
  "TypeScript",
  "Frontend Developer",
  "Web Developer Portfolio",
  "Three.js",
  "GSAP",
  "SaaS Developer",
  "Geekybugs",
];
