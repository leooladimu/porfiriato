import ShortLink, { shortLinkMetadata } from "@/components/ShortLink";

const link = {
  title: "LA Bat Rescue: Site Concept",
  description: "Concept mockups for the Los Angeles Bat Rescue website, dispatch portal and grant reporting.",
  path: "/labr",
  target: "https://claude.ai/artifact/TEHUUDHoE7hX99RUYiLHZ4",
};

export const metadata = shortLinkMetadata(link);

export default function Page() {
  return <ShortLink title={link.title} target={link.target} />;
}
