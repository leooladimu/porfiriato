import ShortLink, { shortLinkMetadata } from "@/components/ShortLink";

const link = {
  title: "LA Bat Rescue: Phase 1 Website Proposal",
  description: "Scope, timeline and terms for the Los Angeles Bat Rescue Phase 1 website.",
  path: "/labr/proposal",
  target: "https://claude.ai/artifact/MeG6k6arzKBaDvsqfKk7iJ",
};

export const metadata = shortLinkMetadata(link);

export default function Page() {
  return <ShortLink title={link.title} target={link.target} />;
}
