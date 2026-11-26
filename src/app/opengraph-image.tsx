import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Abdul Rehman — Full-Stack JavaScript Developer. React, Next.js, NestJS, Node.js, TypeScript and Three.js, with screenshots of the Lumrick and Lire projects.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const png = await readFile(join(process.cwd(), "src/assets/og-image.png"));
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": contentType },
  });
}
