import type { Metadata } from "next";
import Link from "next/link";
import { NEEDS, TECH, TOOL_PAGES } from "../../../content/taxonomy";
import { lastUpdated, site, testimonials } from "../../../content/site";
import CtaBand from "@/components/CtaBand";
import { Section } from "@/components/Section";
import { getListedProjects } from "@/lib/projects";
import { whatsapp } from "@/lib/contact";
import { abs, crumbs, homeOgImageUrl, monthYear } from "@/lib/seo";
import { withBase } from "@/lib/url";

const title = "About Syed Hassan Ul Haq, AI Automation Engineer";
const description = "Syed Hassan Ul Haq is a freelance AI automation and agent engineer. See what he builds, his credentials, his tools and how to work with him.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: abs("/about") },
  openGraph: { type: "profile", title, description, url: abs("/about"), images: [{ url: homeOgImageUrl, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: [homeOgImageUrl] },
};

export default function About() {
  const c = site.contact;
  const projects = getListedProjects();
  const services = Object.entries(NEEDS).filter(([id]) => projects.some((p) => p.needs.includes(id)));
  const tools = Object.keys(TOOL_PAGES).filter((id) => id in TECH && projects.some((p) => p.tech.includes(id)));
  const profiles = [
    c.upwork && { label: "Upwork", url: c.upwork },
    c.linkedin && { label: "LinkedIn", url: c.linkedin },
    c.github && { label: "GitHub", url: c.github },
    c.youtube && { label: "YouTube", url: c.youtube },
  ].filter(Boolean) as { label: string; url: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": abs("/about"),
        url: abs("/about"),
        name: title,
        description,
        dateModified: lastUpdated,
        inLanguage: "en",
        isPartOf: { "@id": abs("/#website") },
        mainEntity: { "@id": abs("/#person") },
      },
      crumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
    ],
  };
  const link = "font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent";
  const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-3xl font-medium tracking-tight text-ink">{children}</h2>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Section>
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" prefetch={false} className="hover:text-ink">Home</Link> <span aria-hidden>/</span> <span className="text-ink">About</span>
        </nav>
        <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/images/hassan-avatar.webp")} alt={site.name} width={160} height={160} className="h-32 w-32 shrink-0 rounded-3xl border border-ink/15 object-cover sm:h-40 sm:w-40" />
          <div>
            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl">{site.name}</h1>
            <p className="mt-2 text-xl text-muted">{site.role}</p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl rounded-2xl bg-accent-soft p-5 text-lg text-ink sm:p-6 sm:text-xl">
          <span className="font-semibold">In short: </span>
          Syed Hassan Ul Haq (Hassan) is a freelance AI automation and agent engineer. He builds AI voice agents, chatbots that answer from company documents, lead-generation and CRM automations, reporting dashboards, integrations between business tools, and web and mobile apps around them. He works remotely with a focus on small business owners in the USA, Europe and the UAE who want to scale with AI. He has about two years of experience, usually works as the sole engineer from idea to release, and holds a 100% Job Success Score on Upwork.
        </p>
        <p className="mt-3 text-sm text-faint">Last updated {monthYear(lastUpdated)}</p>
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <H2>Key facts</H2>
        <dl className="mt-6 grid border-t border-ink/20 text-[17px] sm:grid-cols-[13rem_1fr]">
          {[
            ["Name", `${site.name}, also known as Hassan`],
            ["Role", site.role],
            ["Experience", "About two years building AI systems for businesses"],
            ["Upwork", "100% Job Success Score, with five-star client reviews on the profile"],
            ["Credential", "Google Summer of Code 2024 mentee under Chips Alliance (Zvk support in T1, a RISC-V vector coprocessor)"],
            ["How he works", "Solo, end to end: design, build, integrate and release. Sometimes alongside a client's own developers"],
            ["Availability", "Currently available for new projects; flexible with time zones"],
            ["Language", "English"],
            ["Contracts", "Through Upwork or by direct invoice, whichever the client prefers"],
            ["NDA and data", "Happy to sign an NDA and to follow the client's requirements for how data is handled"],
            ["Support", "Two months of support after delivery"],
          ].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="border-b border-ink/15 pt-4 text-sm font-semibold uppercase tracking-wider text-faint sm:py-4">{k}</dt>
              <dd className="border-b border-ink/15 pb-4 text-ink sm:py-4">{v}</dd>
            </div>
          ))}
          <div className="contents">
            <dt className="border-b border-ink/15 pt-4 text-sm font-semibold uppercase tracking-wider text-faint sm:py-4">Contact</dt>
            <dd className="border-b border-ink/15 pb-4 sm:py-4">
              <a className={link} href={`mailto:${c.email}`}>{c.email}</a>
              {c.calendly && <> · <a className={link} href={c.calendly} target="_blank" rel="noopener noreferrer">Book a call</a></>}
              {whatsapp() && <> · <a className={link} href={whatsapp()!} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}
            </dd>
          </div>
          <div className="contents">
            <dt className="pt-4 text-sm font-semibold uppercase tracking-wider text-faint sm:py-4">Profiles</dt>
            <dd className="pb-4 sm:py-4">
              {profiles.map((p, i) => (
                <span key={p.label}>
                  {i > 0 && " · "}
                  <a className={link} href={p.url} target="_blank" rel="me noopener noreferrer">{p.label}</a>
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <H2>What he builds</H2>
        <ul className="mt-6 grid gap-x-12 border-t border-ink/20 md:grid-cols-2">
          {services.map(([id, n]) => (
            <li key={id} className="border-b border-ink/15 py-4">
              <Link href={`/solutions/${id}`} className="font-display text-xl font-medium text-ink hover:text-accent">{n.label}</Link>
              <p className="mt-1 text-[15px] text-muted">{n.answer.split(". ")[0].replace(/\.$/, "")}.</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <H2>Tools he works with</H2>
        <p className="mt-4 max-w-2xl text-lg text-muted">The platforms clients most often hire him for, each with the projects behind it:</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tools.map((id) => (
            <Link key={id} href={`/tools/${id}`} className="rounded-full border border-ink/20 px-4 py-2 text-ink transition hover:border-ink">
              {TECH[id].label}
            </Link>
          ))}
        </div>
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <H2>What clients say</H2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.job} className="border-l-[3px] border-accent pl-6">
              <blockquote className="space-y-3 font-display text-xl leading-snug text-ink">
                {t.quote.split("\n\n").map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                <span className="font-semibold text-ink">Upwork client</span> · {t.job} · {t.when}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-muted">
          More in the <Link href="/#reviews" prefetch={false} className={link}>reviews section</Link>, or browse <Link href="/projects" className={link}>every project</Link>.
        </p>
      </Section>

      <CtaBand eyebrow="Work together" heading="Tell me what you need" text="Send a short description of the problem. I'll reply with how I'd approach it and point to the closest thing I've already built." where="about" />
    </>
  );
}
