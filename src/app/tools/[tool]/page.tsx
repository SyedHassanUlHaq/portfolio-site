import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEEDS, TECH, TOOL_PAGES } from "../../../../content/taxonomy";
import { lastUpdated, site } from "../../../../content/site";
import Landing from "@/components/Landing";
import { getListedProjects, toCard } from "@/lib/projects";
import { abs, areaServed, audience, crumbs, faqSchema, homeOgImageUrl, pageTitle } from "@/lib/seo";

type Params = { tool: string };

const live = () => Object.keys(TOOL_PAGES).filter((id) => id in TECH && getListedProjects().some((p) => p.tech.includes(id)));
const fill = (s: string, n: number) => s.replaceAll("{count}", String(n));

export const dynamicParams = false;
export const generateStaticParams = () => live().map((tool) => ({ tool }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const id = (await params).tool;
  const t = TOOL_PAGES[id];
  if (!t) return {};
  const n = getListedProjects().filter((p) => p.tech.includes(id)).length;
  const title = pageTitle(t.seoTitle);
  const description = fill(t.seoDescription, n);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(`/tools/${id}`) },
    openGraph: { type: "website", title, description, url: abs(`/tools/${id}`), images: [{ url: homeOgImageUrl, width: 1200, height: 630, alt: t.seoTitle }] },
    twitter: { card: "summary_large_image", title, description, images: [homeOgImageUrl] },
  };
}

export default async function ToolPage({ params }: { params: Promise<Params> }) {
  const { tool } = await params;
  const t = TOOL_PAGES[tool];
  if (!t || !(tool in TECH)) notFound();
  const projects = getListedProjects().filter((p) => p.tech.includes(tool));
  if (projects.length === 0) notFound();
  const label = TECH[tool].label;
  const n = projects.length;
  const description = fill(t.seoDescription, n);

  // services these projects fall under: contextual internal links
  const needs = [...new Set(projects.flatMap((p) => p.needs))].filter((id) => id in NEEDS);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: t.seoTitle,
        description,
        url: abs(`/tools/${tool}`),
        serviceType: `${label} development`,
        areaServed,
        audience,
        provider: { "@type": "Person", "@id": abs("/#person"), name: site.name, url: abs("/") },
      },
      {
        "@type": "WebPage",
        "@id": abs(`/tools/${tool}`),
        url: abs(`/tools/${tool}`),
        name: t.seoTitle,
        description,
        dateModified: lastUpdated,
        inLanguage: "en",
        isPartOf: { "@id": abs("/#website") },
        about: { "@id": abs("/#person") },
      },
      faqSchema(t.faq),
      crumbs([{ name: "Home", path: "/" }, { name: label, path: `/tools/${tool}` }]),
    ],
  };

  const others = [
    { title: "Other tools I work with", links: live().filter((id) => id !== tool).map((id) => ({ href: `/tools/${id}`, label: TECH[id].label })) },
    { title: "What I build with it", links: [...needs.map((id) => ({ href: `/solutions/${id}`, label: NEEDS[id].label })), { href: "/projects", label: "All projects" }] },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Landing
        crumb={label}
        h1={t.h1}
        answer={t.answer}
        intro={fill(t.intro, n)}
        projects={projects.map(toCard)}
        projectsHeading={`${n} ${n === 1 ? "project" : "projects"} built with ${label}`}
        faq={t.faq}
        others={others}
        where="tool"
        ctaHeading={`Need help with ${label}?`}
        ctaText="Describe what you're building or what's broken and I'll tell you honestly how I'd approach it."
      />
    </>
  );
}
