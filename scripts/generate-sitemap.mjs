import { mkdir, writeFile } from "node:fs/promises";

const siteUrl = (process.env.SITE_URL || "https://www.demarvelinfrasolutions.com").replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

const routes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/contact",
  "/sgm-services",
  "/new-royal-services",
  "/aishwarya-height",
  "/de-marvel-furnishings",
  ...[
    "mit-adt-new-hostel-building",
    "mp-office-sob-com-soc",
    "raj-bungalows",
    "shrinivas-building",
    "aishwarya-realtors",
    "com-laboratories",
    "new-royal-services",
    "shree-angan-hostel",
    "vaishnavi-pride-hostel",
    "vitthal-krupa-hostel",
    "classrooms",
    "guest-house",
    "office-interiors",
    "library",
    "nalini-pride-hostel",
  ].map((slug) => `/projects/${slug}`),
  ...[
    ["new-royal-services", ["gardening", "landscaping", "interior-designing", "architecture", "it-solutions"]],
    ["aishwarya-height", ["construction-planning", "project-management", "heavy-machinery-rental", "scaffolding-systems", "tools-and-consumables", "flooring-marble-finishes", "pop-interior-finishing", "electrical-hvac-support", "site-logistics"]],
    ["de-marvel-furnishings", ["residential-interiors", "designer-curtains-fabrics", "wallpapers-wall-decor", "sofa-sets-study-chairs", "wardrobes-space-planning", "smart-controls-automation", "commercial-interiors", "healthcare-interiors", "institutional-spaces"]],
  ].flatMap(([brand, services]) => services.map((service) => `/${brand}/${service}`)),
];

const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("'", "&apos;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const entries = [...new Set(routes)]
  .map(
    (route) => `  <url>\n    <loc>${escapeXml(`${siteUrl}${route}`)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n");

await mkdir("public", { recursive: true });
await writeFile(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);
