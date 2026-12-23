import { renderOgImage } from "@/lib/og";

/** Social preview image for the de pages (see lib/og.tsx). Rendered once at build time. */
export const dynamic = "force-static";

export function GET() {
  return renderOgImage("de");
}
