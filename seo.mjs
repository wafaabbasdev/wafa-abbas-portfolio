import { createServer, loadEnv } from "vite";
import { writeFile, readFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
const env = loadEnv("production", process.cwd(), "SITE_URL");
const url =
  process.env.SITE_URL ||
  env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
const root = url ? new URL("/", url).href : "";
if (root && !root.startsWith("https://"))
  throw Error("SITE_URL must use HTTPS");
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { App } = await vite.ssrLoadModule("/src/main.tsx");
  const body = renderToString(React.createElement(App));
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Wafa Abbas",
    jobTitle: "Software Engineer & AI Developer",
    sameAs: [
      "https://github.com/wafaabbasdev",
      "https://www.linkedin.com/in/wafaabbasdev/",
    ],
    knowsAbout: [
      "Machine learning",
      "Full-stack web development",
      "AI automation",
    ],
    ...(root ? { url: root, image: root + "wafa.webp" } : {}),
  };
  const portfolio = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Wafa Abbas Portfolio | Software Engineer & AI Developer",
    mainEntity: person,
    ...(root ? { url: root } : {}),
  };
  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Wafa Abbas Portfolio",
    ...(root ? { url: root } : {}),
  };
  const meta = `<meta property="og:site_name" content="Wafa Abbas Portfolio"><script type="application/ld+json">${JSON.stringify(site)}</script><meta name="author" content="Wafa Abbas"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="profile"><meta property="og:title" content="Wafa Abbas Portfolio | Software Engineer &amp; AI Developer"><meta property="og:description" content="Explore Wafa Abbas’s developer portfolio, AI projects and technical skills."><meta name="twitter:card" content="summary_large_image">
${root ? '<link rel="canonical" href="' + root + '"><meta property="og:url" content="' + root + '"><meta property="og:image" content="' + root + 'share.webp">' : ""}
<script type="application/ld+json">${JSON.stringify(portfolio)}</script>`;
  let html = await readFile("dist/index.html", "utf8");
  html = html
    .replace("</head>", () => meta + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + body + "</div>",
    );
  await writeFile("dist/index.html", html);
  await writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\n" +
      (root ? "Sitemap: " + root + "sitemap.xml\n" : ""),
  );
  if (root)
    await writeFile(
      "dist/sitemap.xml",
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
        root +
        "</loc></url></urlset>",
    );
} finally {
  await vite.close();
}
