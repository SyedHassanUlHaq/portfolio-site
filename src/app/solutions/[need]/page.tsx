import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEEDS, TOOL_PAGES } from "../../../../content/taxonomy";
import { lastUpdated, site } from "../../../../content/site";
import Landing from "@/components/Landing";
import { techLabel } from "@/lib/labels";
import { getListedProjects, toCard } from "@/lib/projects";
import { abs, areaServed, audience, crumbs, faqSchema, homeOgImageUrl, pageTitle } from "@/lib/seo";

type Params = { need: string };

const live = () => Object.keys(NEEDS).filter((id) => getListedProjects().some((p) => p.needs.includes(id)));

export const dynamicParams = false;
export const generateStaticParams = () => live().map((need) => ({ need }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const id = (await params).need;
  const n = NEEDS[id];
  if (!n) return {};
  const title = pageTitle(n.seoTitle);
  return {
    title: { absolute: title },
    description: n.seoDescription,
    alternates: { canonical: abs(`/solutions/${id}`) },
    openGraph: { type: "website", title, description: n.seoDescription, url: abs(`/solutions/${id}`), images: [{ url: homeOgImageUrl, width: 1200, height: 630, alt: n.seoTitle }] },
    twitter: { card: "summary_large_image", title, description: n.seoDescription, images: [homeOgImageUrl] },
  };
}

export default async function Solution({ params }: { params: Promise<Params> }) {
  const { need } = await params;
  const n = NEEDS[need];
  if (!n) notFound();
  const projects = getListedProjects().filter((p) => p.needs.includes(need));
  if (projects.length === 0) notFound();

  // tools that appear in these projects and have their own page: contextual internal links
  const tools = [...new Set(projects.flatMap((p) => p.tech))].filter((t) => t in TOOL_PAGES);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: n.seoTitle,
        description: n.seoDescription,
        url: abs(`/solutions/${need}`),
        serviceType: n.label,
        areaServed,
        audience,
        provider: { "@type": "Person", "@id": abs("/#person"), name: site.name, url: abs("/") },
      },
      {
        "@type": "WebPage",
        "@id": abs(`/solutions/${need}`),
        url: abs(`/solutions/${need}`),
        name: n.seoTitle,
        description: n.seoDescription,
        dateModified: lastUpdated,
        inLanguage: "en",
        isPartOf: { "@id": abs("/#website") },
        about: { "@id": abs("/#person") },
      },
      faqSchema(n.faq),
      crumbs([{ name: "Home", path: "/" }, { name: n.label, path: `/solutions/${need}` }]),
    ],
  };

  const others = [
    {
      title: "Other things I can build",
      links: [
        ...live().filter((id) => id !== need).map((id) => ({ href: `/solutions/${id}`, label: NEEDS[id].label })),
        { href: "/projects", label: "All projects" },
      ],
    },
    ...(tools.length ? [{ title: "Tools I use for this", links: tools.map((t) => ({ href: `/tools/${t}`, label: techLabel(t) })) }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Landing
        crumb={n.label}
        h1={n.h1}
        answer={n.answer}
        intro={n.intro}
        projects={projects.map(toCard)}
        projectsHeading={`${projects.length} ${projects.length === 1 ? "project" : "projects"} like this`}
        faq={n.faq}
        others={others}
        where="solution"
        ctaHeading="Let's talk about yours"
        ctaText="Describe what you need and I'll tell you honestly how I'd approach it, and which of these projects is closest."
      />
    </>
  );
}
