import { AUDIENCES, NEEDS, TECH, TOOL_PAGES } from "../../../content/taxonomy";
import { lastUpdated } from "../../../content/site";
import { getListedProjects } from "@/lib/projects";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

type Entry = { url: string; lastmod: string; changefreq: string; priority: number };

/**
 * Written by hand instead of Next's built-in sitemap so the XML uses the exact namespace from the sitemaps.org
 * standard (http://, not https://). Next's version declares https://, which Google can reject as "Couldn't fetch".
 */
function entries(): Entry[] {
  const projects = getListedProjects();
  const monthly = (url: string, priority: number): Entry => ({ url, lastmod: lastUpdated, changefreq: "monthly", priority });
  return [
    monthly(abs("/"), 1),
    ...Object.keys(AUDIENCES).map((id) => monthly(abs(`/for/${id}`), 0.9)),
    monthly(abs("/about"), 0.8),
    monthly(abs("/projects"), 0.8),
    ...Object.keys(TOOL_PAGES)
      .filter((id) => id in TECH && projects.some((p) => p.tech.includes(id)))
      .map((id) => monthly(abs(`/tools/${id}`), 0.8)),
    ...Object.keys(NEEDS)
      .filter((id) => projects.some((p) => p.needs.includes(id)))
      .map((id) => monthly(abs(`/solutions/${id}`), 0.8)),
    ...projects.map((p) => ({ url: abs(`/projects/${p.slug}`), lastmod: p.updated ?? lastUpdated, changefreq: "yearly", priority: 0.7 })),
  ];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const body = entries()
    .map((e) => `  <url>\n    <loc>${esc(e.url)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
