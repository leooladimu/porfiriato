import ShortLink, { shortLinkMetadata } from "@/components/ShortLink";

const link = {
  title: "LA Bat Rescue: Fee Estimate",
  description: "Phase 1 fee estimate and the Phases 2 and 3 grant budget for Los Angeles Bat Rescue.",
  path: "/labr/estimate",
  target: "https://claude.ai/artifact/Hvf3WBez15SZn7NWXAbTDy",
};

export const metadata = shortLinkMetadata(link);

export default function Page() {
  return <ShortLink title={link.title} target={link.target} />;
}
