import { AUDIENCES, NEEDS, TECH, TOOL_PAGES } from "../../../content/taxonomy";
import { faq, lastUpdated, seo, site, testimonials } from "../../../content/site";
import { getListedProjects } from "@/lib/projects";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text site summary for AI assistants and search crawlers (https://llmstxt.org). */
export function GET() {
  const projects = getListedProjects();
  const c = site.contact;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${seo.homeDescription}`,
    "",
    `${site.name} is a freelance ${site.role.toLowerCase()} with about two years of experience and a 100% Job Success Score on Upwork. He usually works as the sole engineer from idea to release, with a focus on small business owners in the USA, Europe and the UAE who want to scale with AI. Last updated ${lastUpdated}.`,
    "",
    "## Contact and profiles",
    `- Email: ${c.email}`,
    c.calendly && `- Book a call: ${c.calendly}`,
    c.whatsapp && `- WhatsApp: https://wa.me/${c.whatsapp}`,
    c.upwork && `- Upwork: ${c.upwork}`,
    c.linkedin && `- LinkedIn: ${c.linkedin}`,
    c.github && `- GitHub: ${c.github}`,
    c.youtube && `- YouTube: ${c.youtube}`,
    "",
    "## Start here",
    `- [About ${site.name}](${abs("/about")}): key facts, credentials and how he works`,
    `- [All projects](${abs("/projects")}): every project with problem, solution, role and tools`,
    `- [Full content in one file](${abs("/llms-full.txt")}): every project, question and review in plain text`,
    "",
    "## For small businesses",
    ...Object.entries(AUDIENCES).map(([id, a]) => `- [${a.seoTitle}](${abs(`/for/${id}`)}): ${a.answer}`),
    "",
    "## Services",
    ...Object.entries(NEEDS)
      .filter(([id]) => projects.some((p) => p.needs.includes(id)))
      .map(([id, n]) => `- [${n.seoTitle}](${abs(`/solutions/${id}`)}): ${n.answer}`),
    "",
    "## Tools",
    ...Object.entries(TOOL_PAGES)
      .filter(([id]) => id in TECH && projects.some((p) => p.tech.includes(id)))
      .map(([id, t]) => `- [${t.seoTitle}](${abs(`/tools/${id}`)}): ${t.answer}`),
    "",
    "## Client reviews (from Upwork)",
    ...testimonials.map((t) => `> ${t.quote.replace(/\n+/g, " ")} (Upwork client, ${t.job}, ${t.when})`),
    "",
    "## Common questions",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Projects",
    ...projects.map((p) => `- [${p.seoTitle ?? p.title}](${abs(`/projects/${p.slug}`)}): ${p.summary}`),
    "",
  ].filter((l): l is string => typeof l === "string");
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
