import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCES, NEEDS } from "../../../../content/taxonomy";
import { lastUpdated, site } from "../../../../content/site";
import { Arrow } from "@/components/Icons";
import Landing from "@/components/Landing";
import { Section } from "@/components/Section";
import { getListedProjects, toCard } from "@/lib/projects";
import { abs, areaServed, audience as audienceSchema, crumbs, faqSchema, homeOgImageUrl, pageTitle } from "@/lib/seo";

type Params = { audience: string };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(AUDIENCES).map((audience) => ({ audience }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const id = (await params).audience;
  const a = AUDIENCES[id];
  if (!a) return {};
  const title = pageTitle(a.seoTitle);
  return {
    title: { absolute: title },
    description: a.seoDescription,
    alternates: { canonical: abs(`/for/${id}`) },
    openGraph: { type: "website", title, description: a.seoDescription, url: abs(`/for/${id}`), images: [{ url: homeOgImageUrl, width: 1200, height: 630, alt: a.seoTitle }] },
    twitter: { card: "summary_large_image", title, description: a.seoDescription, images: [homeOgImageUrl] },
  };
}

export default async function AudiencePage({ params }: { params: Promise<Params> }) {
  const id = (await params).audience;
  const a = AUDIENCES[id];
  if (!a) notFound();
  const projects = getListedProjects();
  const live = Object.keys(NEEDS).filter((n) => projects.some((p) => p.needs.includes(n)));
  const starts = a.starts.filter(([, need]) => live.includes(need));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: a.seoTitle,
        description: a.seoDescription,
        url: abs(`/for/${id}`),
        serviceType: "AI automation",
        areaServed,
        audience: audienceSchema,
        provider: { "@type": "Person", "@id": abs("/#person"), name: site.name, url: abs("/") },
      },
      {
        "@type": "WebPage",
        "@id": abs(`/for/${id}`),
        url: abs(`/for/${id}`),
        name: a.seoTitle,
        description: a.seoDescription,
        dateModified: lastUpdated,
        inLanguage: "en",
        isPartOf: { "@id": abs("/#website") },
        about: { "@id": abs("/#person") },
      },
      faqSchema(a.faq),
      crumbs([{ name: "Home", path: "/" }, { name: a.label, path: `/for/${id}` }]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Landing
        crumb={a.label}
        h1={a.h1}
        answer={a.answer}
        intro={a.intro}
        extra={
          <Section className="border-t border-ink/15 pt-12 sm:pt-16">
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink">Where small businesses usually start</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">Pick the problem that sounds most like your week:</p>
            <ol className="mt-8 grid border-t border-ink/20 md:grid-cols-2 md:gap-x-12">
              {starts.map(([problem, need], i) => (
                <li key={need} className="border-b border-ink/15">
                  <Link href={`/solutions/${need}`} className="group flex items-baseline gap-4 py-4 transition-colors hover:bg-white/50">
                    <span aria-hidden className="w-7 shrink-0 text-sm tabular-nums text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">
                      <span className="block font-display text-xl font-medium text-ink">{problem}</span>
                      <span className="mt-0.5 block text-sm text-muted">{NEEDS[need].label}</span>
                    </span>
                    <Arrow className="h-4 w-4 self-center text-faint transition group-hover:translate-x-1 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ol>
          </Section>
        }
        projects={projects.slice(0, 6).map(toCard)}
        projectsHeading="A few things I've built for businesses like yours"
        faq={a.faq}
        others={[{ title: "Browse by what you need", links: [...live.map((n) => ({ href: `/solutions/${n}`, label: NEEDS[n].label })), { href: "/projects", label: "All projects" }] }]}
        where="audience"
        ctaHeading="Tell me what's eating your week"
        ctaText="Describe it in a few lines. I'll tell you honestly whether AI can take it on and how I'd approach it."
      />
    </>
  );
}
