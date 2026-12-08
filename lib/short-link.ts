import { OG_IMAGE, SITE_NAME, SITE_URL } from "./site";

export type ShortLink = {
  title: string;
  description: string;
  path: string;
  target: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// A bare page, outside the site layout: crawlers read the preview tags,
// people are sent straight on to `target` with nothing of the site drawn first.
export function shortLinkResponse({ title, description, path, target }: ShortLink): Response {
  const url = `${SITE_URL}${path}`;
  const t = esc(title);
  const d = esc(description);
  const to = esc(target);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b1020">
<link rel="icon" type="image/png" sizes="32x32" href="/labr/favicon-32.png">
<link rel="icon" type="image/png" sizes="512x512" href="/labr/icon.png">
<link rel="apple-touch-icon" href="/labr/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE_NAME)}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${OG_IMAGE}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(target)});</script>
<style>html,body{margin:0;height:100%;background:#0b1020}</style>
</head>
<body></body>
</html>`;
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
