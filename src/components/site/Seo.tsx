import { useEffect } from "react";
import { demarvelContact } from "@/lib/siteContent";
import { siteDescription, siteName, socialPreviewPath } from "@/lib/siteConfig";

const defaultDescription = siteDescription;

const routeMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: `${siteName} | Interior Design & Infrastructure Solutions`,
    description: defaultDescription,
  },
  "/about": {
    title: `About | ${siteName}`,
    description: `Learn about ${siteName}'s interior design, architectural planning, infrastructure and landscaping capabilities.`,
  },
  "/services": {
    title: `Services | ${siteName}`,
    description: `Interior design and execution, infrastructure development, architectural solutions and landscaping from ${siteName}.`,
  },
  "/portfolio": {
    title: `Projects & Portfolio | ${siteName}`,
    description: `Explore project records across interior design, residential, commercial, institutional, infrastructure, landscaping and architectural design.`,
  },
  "/contact": {
    title: `Contact | ${siteName}`,
    description: `Discuss residential, commercial, institutional and infrastructure requirements with ${siteName}.`,
  },
  "/sgm-services": {
    title: `SGM Services | ${siteName}`,
    description: `Commercial offices, guest houses and hostel project work delivered through SGM Services in Pune.`,
  },
  "/new-royal-services": {
    title: `New Royal Services | ${siteName}`,
    description: `Landscaping, interior design, architecture and IT support for homes, businesses and institutions.`,
  },
  "/aishwarya-height": {
    title: `Aishwarya Realtors | ${siteName}`,
    description: `Explore Aishwarya Realtors residential planning, interiors and project execution in Pune.`,
  },
  "/de-marvel-furnishings": {
    title: `De Marvel Furnishings | ${siteName}`,
    description: `Residential, commercial and institutional interior furnishings, space planning and installation support.`,
  },
};

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    if (property) element.setAttribute("property", name);
    else element.setAttribute("name", name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function Seo({
  title,
  description,
  noindex = false,
}: {
  title?: string;
  description?: string;
  noindex?: boolean;
}) {
  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    const meta = routeMeta[path] ?? {
      title: `${siteName} | Project Portfolio`,
      description: defaultDescription,
    };
    const resolvedTitle = title ?? meta.title;
    const resolvedDescription = description ?? meta.description;
    const canonical = `${window.location.origin}${path}`;
    const image = `${window.location.origin}${socialPreviewPath}`;

    document.title = resolvedTitle;
    setMeta("description", resolvedDescription);
    setMeta(
      "robots",
      noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1",
    );
    setMeta("author", siteName);
    setMeta("keywords", "interior design Pune, architecture Pune, infrastructure development, landscaping Pune, turnkey construction");
    setMeta("og:type", "website", true);
    setMeta("og:site_name", siteName, true);
    setMeta("og:locale", "en_IN", true);
    setMeta("og:title", resolvedTitle, true);
    setMeta("og:description", resolvedDescription, true);
    setMeta("og:url", canonical, true);
    setMeta("og:image", image, true);
    setMeta("og:image:alt", `${siteName} logo`, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", resolvedTitle);
    setMeta("twitter:description", resolvedDescription);
    setMeta("twitter:image", image);
    setMeta("twitter:image:alt", `${siteName} logo`);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    let structuredData = document.head.querySelector<HTMLScriptElement>("#dmarvel-structured-data");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "dmarvel-structured-data";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": `${window.location.origin}/#business`,
          name: siteName,
          url: window.location.origin,
          image,
          description: defaultDescription,
          telephone: demarvelContact.phoneDisplay,
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: demarvelContact.office,
            addressLocality: "Pune",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          areaServed: ["Pune", "Maharashtra", "India"],
        },
        {
          "@type": "WebSite",
          "@id": `${window.location.origin}/#website`,
          url: window.location.origin,
          name: siteName,
          publisher: { "@id": `${window.location.origin}/#business` },
        },
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: resolvedTitle,
          description: resolvedDescription,
          isPartOf: { "@id": `${window.location.origin}/#website` },
        },
      ],
    });
  }, [description, noindex, title]);

  return null;
}
