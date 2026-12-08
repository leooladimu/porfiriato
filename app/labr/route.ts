import { shortLinkResponse } from "@/lib/short-link";

export const dynamic = "force-static";

export function GET() {
  return shortLinkResponse({
    title: "LA Bat Rescue: Site Concept",
    description: "Concept mockups for the Los Angeles Bat Rescue website, dispatch portal and grant reporting.",
    path: "/labr",
    target: "https://claude.ai/artifact/TEHUUDHoE7hX99RUYiLHZ4",
  });
}
