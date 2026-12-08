import type { Metadata } from "next";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

type ShortLinkProps = {
  title: string;
  description: string;
  path: string;
  target: string;
};

// Link-preview page: crawlers read the Open Graph tags, people are sent on to `target`.
export function shortLinkMetadata({ title, description, path }: Omit<ShortLinkProps, "target">): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export default function ShortLink({ title, target }: Pick<ShortLinkProps, "title" | "target">) {
  return (
    <section className="page-content">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <h1>{title}</h1>
      <p>
        Opening… <a href={target}>Continue</a> if nothing happens.
      </p>
    </section>
  );
}
