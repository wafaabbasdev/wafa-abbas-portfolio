import { createServer, loadEnv } from "vite";
import { writeFile, readFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
const env = loadEnv("production", process.cwd(), "SITE_URL");
const url =
  process.env.SITE_URL ||
  env.SITE_URL ||
  "https://wafa-abbas-portfolio.vercel.app/";
const root = new URL("/", url).href;
if (!root.startsWith("https://")) throw Error("SITE_URL must use HTTPS");
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { App } = await vite.ssrLoadModule("/src/main.tsx");
  const body = renderToString(React.createElement(App));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": root + "#website",
        url: root,
        name: "Wafa Abbas Portfolio",
        alternateName: "Wafa Abbas",
        publisher: {
          "@id": root + "#person",
        },
      },
      {
        "@type": "Person",
        "@id": root + "#person",
        name: "Wafa Abbas",
        url: root,
        image: root + "portrait.webp",
        jobTitle: "Software Engineer & AI Developer",
        description:
          "Software Engineering undergraduate at CUST Islamabad, focused on Full Stack Development, Artificial Intelligence and Machine Learning.",
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Capital University of Science and Technology",
        },
        sameAs: [
          "https://github.com/wafaabbasdev",
          "https://www.linkedin.com/in/wafaabbasdev/",
        ],
        knowsAbout: [
          "Software Engineering",
          "Full Stack Development",
          "Artificial Intelligence",
          "Machine Learning",
          "Prompt Engineering",
          "Web Development",
          "Cybersecurity",
          "React",
          "Python",
          "JavaScript",
          "AI automation",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": root + "#profile",
        url: root,
        name: "Wafa Abbas Portfolio",
        isPartOf: {
          "@id": root + "#website",
        },
        mainEntity: {
          "@id": root + "#person",
        },
      },
    ],
  };
  let html = await readFile("dist/index.html", "utf8");
  // Re-running the script after a completed build must not append duplicate tags.
  if (html.includes("<!-- wa-seo -->"))
    throw Error("Already processed. Run npm run build to regenerate.");
  const title = html.match(/<title>(.*?)<\/title>/i)?.[1];
  const description = html.match(
    /<meta\s+name="description"\s+content="([^"]+)"/i,
  )?.[1];
  if (!title || !description) throw Error("Missing page title or description");
  const meta = `<!-- wa-seo -->
<link rel="canonical" href="${root}" />
<meta name="author" content="Wafa Abbas" />
<meta name="robots" content="index,follow,max-image-preview:large" />
<meta property="og:site_name" content="${schema["@graph"][0].name}" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:url" content="${root}" />
<meta property="og:image" content="${root}share.webp" />
<meta name="twitter:card" content="summary_large_image" />
<script type="application/ld+json">${JSON.stringify(schema)}</script>
`;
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
