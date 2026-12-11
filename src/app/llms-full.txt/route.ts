import { AUDIENCES, NEEDS, TECH, TOOL_PAGES } from "../../../content/taxonomy";
import { faq, lastUpdated, seo, site, testimonials } from "../../../content/site";
import { industryLabel, needLabel, techLabel } from "@/lib/labels";
import { getListedProjects } from "@/lib/projects";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

/** Everything on the site as one plain-text file, for AI assistants that read a whole source at once. */
export function GET() {
  const projects = getListedProjects();
  const out: string[] = [
    `# ${site.name}: full site content`,
    "",
    `> ${seo.homeDescription}`,
    "",
    `Source: ${abs("/")} · Last updated ${lastUpdated}. Client names are intentionally omitted.`,
    "",
    "## For small businesses",
  ];
  for (const [id, a] of Object.entries(AUDIENCES)) {
    out.push(`### ${a.seoTitle}`, abs(`/for/${id}`), a.answer, a.intro, "");
    for (const f of a.faq) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
  }
  out.push("## Services");
  for (const [id, n] of Object.entries(NEEDS).filter(([id]) => projects.some((p) => p.needs.includes(id)))) {
    out.push(`### ${n.seoTitle}`, abs(`/solutions/${id}`), n.answer, n.intro, "");
    for (const f of n.faq) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
  }
  out.push("## Tools");
  for (const [id, t] of Object.entries(TOOL_PAGES).filter(([id]) => id in TECH && projects.some((p) => p.tech.includes(id)))) {
    const n = projects.filter((p) => p.tech.includes(id)).length;
    out.push(`### ${t.seoTitle}`, abs(`/tools/${id}`), t.answer, t.intro.replaceAll("{count}", String(n)), "");
    for (const f of t.faq) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
  }
  out.push("## Projects");
  for (const p of projects) {
    out.push(
      `### ${p.title}`,
      abs(`/projects/${p.slug}`),
      `Solves: ${p.needs.map(needLabel).join(", ")} · Industry: ${p.industries.map(industryLabel).join(", ")} · Built with: ${p.tech.map(techLabel).join(", ")}${p.updated ? ` · Updated ${p.updated}` : ""}`,
      p.summary,
    );
    if (p.problem) out.push(`Problem: ${p.problem}`);
    if (p.solution) out.push(`What I built: ${p.solution}`);
    if (p.highlights?.length) out.push("Highlights:", ...p.highlights.map((h) => `- ${h}`));
    if (p.role) out.push(`My role: ${p.role}`);
    if (p.results?.length) out.push("What it achieves:", ...p.results.map((r) => `- ${r.value ? `${r.value} ` : ""}${r.label}`));
    if (p.challenges?.length) out.push("Problems solved:", ...p.challenges.map((c) => `- ${c.title}: ${c.text}`));
    out.push("");
  }
  out.push("## Client reviews (from Upwork)", ...testimonials.map((t) => `> ${t.quote.replace(/\n+/g, " ")} (Upwork client, ${t.job}, ${t.when})`), "", "## Common questions");
  for (const f of faq) out.push(`Q: ${f.q}`, `A: ${f.a}`, "");
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
