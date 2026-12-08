import { shortLinkResponse } from "@/lib/short-link";

export const dynamic = "force-static";

export function GET() {
  return shortLinkResponse({
    title: "LA Bat Rescue: Fee Estimate",
    description: "Phase 1 fee estimate and the Phases 2 and 3 grant budget for Los Angeles Bat Rescue.",
    path: "/labr/estimate",
    target: "https://claude.ai/artifact/Hvf3WBez15SZn7NWXAbTDy",
  });
}
