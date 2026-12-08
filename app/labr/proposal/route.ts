import { shortLinkResponse } from "@/lib/short-link";

export const dynamic = "force-static";

export function GET() {
  return shortLinkResponse({
    title: "LA Bat Rescue: Phase 1 Website Proposal",
    description: "Scope, timeline and terms for the Los Angeles Bat Rescue Phase 1 website.",
    path: "/labr/proposal",
    target: "https://claude.ai/artifact/MeG6k6arzKBaDvsqfKk7iJ",
  });
}
