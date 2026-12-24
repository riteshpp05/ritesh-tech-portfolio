import type { Plugin } from "vite";
import { projects } from "./src/data/projectData";
import { escapeHtml, origin, pageHead } from "./src/seo";

const summaries = projects.map(({ slug, title, subtitle, heroImage }) =>
  ({ slug, title, subtitle, heroImage }));
const paths = ["/", "/freelance", ...projects.map(p => "/projects/" + p.slug)];
const links = "<ul>" + projects.map(p =>
  `<li><a href="/projects/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.subtitle)}</li>`
).join("\n") + "</ul>";

function content(path: string, home: string) {
  if (path === "/") return home.replace("<!--projects-->", links) + '<a href="/freelance">Freelance</a>';
  const project = projects.find(p => path === "/projects/" + p.slug);
  const back = '<a href="/">Ritesh Patil</a>';
  if (path === "/freelance") return `${back}
    <h1>CUSTOM AI &amp; SOFTWARE THAT YOUR TEAM CAN RELY ON.</h1>
    <p>Hi, I’m Ritesh—an SAP BTP &amp; AI/ML engineer based in Pune. I build document Q&amp;A tools,
    private on-premise AI assistants, SAP BTP monitoring apps, and clean web dashboards—working
    directly with founders and business teams from day-one sketch to live launch.</p>
    <h2>Built for real teams. Explained in plain English.</h2>${links}`;
  if (!project) return back + "<h1>Project Not Found</h1>";
  const section = (title: string, items: string[]) =>
    `<h2>${title}</h2>` + items.map(item => `<p>${escapeHtml(item)}</p>`).join("");
  return `${back}<article><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.subtitle)}</p>
    ${section("What It Does", project.overview)}${section("The Problem", project.problem)}
    ${section("Main Goals", project.goals)}${section("What I Built", project.myRole)}
    ${section("Tools Used", [project.stackSummary])}${section("Results", project.outcome)}
    ${section("Takeaways", project.learnings)}</article><a href="/freelance#case-studies">Case studies</a>`;
}

function render(html: string, path: string) {
  const preload = path === "/" ? '<link rel="preload" href="/Final.glb" as="fetch" crossorigin="anonymous">' : "";
  return html.replace("<head>", `<head data-route="${paths.includes(path) ? path : "missing"}">`)
    .replace("<!--page-head-->", () => preload + pageHead(path, summaries))
    .replace(/<!--content-start-->([\s\S]*?)<!--content-end-->/, (_, home) =>
      `<main id="static-page">${content(path, home)}</main>`);
}

// Keep a single Vite entry so all static routes share the same compiled application.
export function portfolioPages(): Plugin {
  return {
    name: "portfolio-pages",
    enforce: "post",
    config: (_, env) => ({
      // Preview should return 404 for missing documents instead of serving the homepage.
      appType: env.isPreview ? "mpa" : "spa",
      define: { __PROJECT_SUMMARIES__: JSON.stringify(summaries) },
    }),
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const path = (ctx.originalUrl || ctx.path).split("?")[0].replace(/\/+$/, "");
      return render(html, path === "/index.html" ? "/" : path || "/");
    },
    generateBundle(_, bundle) {
      const entry = bundle["index.html"];
      if (entry?.type !== "asset" || typeof entry.source !== "string" ||
          !entry.source.includes("<!--page-head-->") || !entry.source.includes("<!--content-start-->")) {
        this.error("Missing portfolio HTML template");
      }
      const html = entry.source;
      entry.source = render(html, "/");
      // Derive the release sitemap from the same routes as the HTML documents.
      const urls = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source:
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      for (const path of paths.slice(1)) {
        this.emitFile({ type: "asset", fileName: path.slice(1) + ".html", source: render(html, path) });
      }
      // Keep legacy bookmarks working on static hosts as well as Vercel.
      const aliases = [
        ["case-studies", "/freelance#case-studies"], ["freelancing", "/freelance"],
        ...projects.flatMap(p => ["case-study", "case-studies"].map(prefix =>
          [prefix + "/" + p.slug, "/projects/" + p.slug])),
      ];
      for (const [alias, target] of aliases) {
        this.emitFile({ type: "asset", fileName: alias + ".html",
          source: `<!doctype html><html lang="en"><head><meta charset="utf-8">
            <meta http-equiv="refresh" content="0;url=${target}">
            <link rel="canonical" href="${origin}${target.split("#")[0]}">
            <title>Ritesh Patil</title></head><body><a href="${target}">Continue</a></body></html>` });
      }
      this.emitFile({ type: "asset", fileName: "404.html", source: render(html, "/404") });
    },
  };
}
