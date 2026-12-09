import { readFileSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";

// The live LA Bat Rescue mockup: one self-contained page, built from the
// site-concept artboards (rebuild kit: build.py), served straight from oleo.dev.
const html = readFileSync(join(process.cwd(), "lib/labr/mockup.html"), "utf8");

export function GET() {
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
