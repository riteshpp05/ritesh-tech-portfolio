import person from "./data/person.json";
import type { Project } from "./types/projectTypes";

export const origin = "https://ritesh-tech-portfolio.vercel.app";
export type Summary = Pick<Project, "title" | "slug" | "subtitle" | "heroImage">;

export const escapeHtml = (text: string) => text.replace(/&/g, "&amp;")
  .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Shared by the static HTML generator and client-side route transitions.
export function pageHead(path: string, projects: Summary[]) {
  const project = projects.find(p => path === `/projects/${p.slug}`);
  const home = path === "/";
  if (!home && path !== "/freelance" && !project) {
    return '<title data-page-meta>Page not found | Ritesh Patil</title><meta data-page-meta name="robots" content="noindex">';
  }
  const url = origin + path;
  const title = project ? project.title + " | Ritesh Patil" : home
    ? "Ritesh Patil — SAP BTP Associate & AI/ML Engineer | Pune, India"
    : "Freelance AI & Software Development | Ritesh Patil";
  const description = project?.subtitle ?? (home
    ? "Ritesh Patil is an SAP BTP Associate and AI/ML Engineer in Pune. Explore his SAP Joule and Ariba integration at Cloudstine, SAP CAP projects and AI applications."
    : "Ritesh Patil builds private AI assistants, document search tools, SAP BTP monitoring apps and web dashboards for founders and business teams.");
  const image = origin + (project?.heroImage || "/logo.png");
  const alt = project?.title || "Ritesh Patil";
  const tags = {
    "og:type": project ? "article" : home ? "profile" : "website",
    "og:site_name": "Ritesh Patil", "og:title": title, "og:description": description,
    "og:url": url, "og:image": image, "og:image:alt": alt, "og:locale": "en_US",
    "twitter:card": project ? "summary_large_image" : "summary",
    "twitter:title": title, "twitter:description": description,
    "twitter:image": image, "twitter:image:alt": alt,
  };
  const author = { "@id": origin + "/#person" };
  const site = { "@id": origin + "/#website" };
  const page = { "@type": home ? "ProfilePage" : "WebPage", "@id": url + "#page",
    url, name: title, description, isPartOf: site, mainEntity: home ? author : { "@id": url + "#main" } };
  const graph = [
    { ...person, ...author, url: origin + "/" },
    { ...site, "@type": "WebSite", name: "Ritesh Patil", url: origin + "/", publisher: author },
    page,
    ...(home ? [] : [{ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ritesh Patil", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: project?.title || "Freelance", item: url },
    ] }]),
    ...(project ? [{ "@type": "Article", "@id": url + "#main", headline: project.title,
      url, author, image, description, mainEntityOfPage: { "@id": page["@id"] } }]
      : [{ "@type": "ItemList", name: "SAP BTP and AI/ML projects", itemListElement:
        projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title,
          url: origin + "/projects/" + p.slug })) }]),
    ...(path === "/freelance" ? [{ "@type": "Service", "@id": url + "#main",
      name: "Freelance AI & Software Development", provider: author, description, url }] : []),
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return [
    `<title>${escapeHtml(title)}</title>`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    ...Object.entries(tags).map(([key, value]) =>
      `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escapeHtml(value)}">`),
    `<script type="application/ld+json">${json}</script>`,
  ].map(tag => tag.replace(/^<(\w+)/, "<$1 data-page-meta")).join("\n  ");
}
