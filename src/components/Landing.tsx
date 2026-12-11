import Link from "next/link";
import { lastUpdated, site } from "../../content/site";
import { ev } from "@/lib/analytics";
import { book } from "@/lib/contact";
import { monthYear } from "@/lib/seo";
import type { ProjectCardData } from "@/lib/types";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import { Arrow } from "./Icons";
import ProjectRow from "./ProjectRow";
import { Section } from "./Section";

export type Others = { title: string; links: { href: string; label: string }[] };

/** Shared layout for service and tool landing pages: a quotable answer first, then proof, then questions. */
export default function Landing({
  crumb, h1, answer, intro, projects, projectsHeading, faq, others, where, ctaHeading, ctaText, extra,
}: {
  crumb: string;
  h1: string;
  answer: string;
  intro: string;
  projects: ProjectCardData[];
  projectsHeading: string;
  faq: { q: string; a: string }[];
  others: Others[];
  where: string;
  ctaHeading: string;
  ctaText: string;
  extra?: React.ReactNode;
}) {
  const call = book(`Question about: ${crumb}`);
  return (
    <>
      <Section>
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" prefetch={false} className="hover:text-ink">Home</Link> <span aria-hidden>/</span> <span className="text-ink">{crumb}</span>
        </nav>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl">{h1}</h1>
        <p className="mt-6 max-w-3xl rounded-2xl bg-accent-soft p-5 text-lg text-ink sm:p-6 sm:text-xl">
          <span className="font-semibold">In short: </span>
          {answer}
        </p>
        <p className="mt-6 max-w-2xl text-xl text-muted">{intro}</p>
        <p className="mt-3 text-sm text-faint">Last updated {monthYear(lastUpdated)}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={call.href} {...(call.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...ev("cta-click", { where: `${where}-top` })} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 font-medium text-bg hover:bg-accent">
            Book a call <Arrow className="h-4 w-4" />
          </a>
          {site.contact.upwork && (
            <a href={site.contact.upwork} target="_blank" rel="noopener noreferrer" {...ev("cta-click", { where: `${where}-top-upwork` })} className="inline-flex h-12 items-center justify-center rounded-full border-2 border-ink/15 bg-surface px-7 font-medium text-ink hover:border-ink">
              Hire me on Upwork
            </a>
          )}
        </div>
      </Section>

      {extra}

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <h2 className="font-display text-3xl font-medium tracking-tight text-ink">{projectsHeading}</h2>
        <ol className="mt-8 border-t border-ink/20">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} n={i + 1} />
          ))}
        </ol>
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <h2 className="mb-6 font-display text-3xl font-medium tracking-tight text-ink">Common questions</h2>
        <Faq items={faq} />
      </Section>

      <Section className="border-t border-ink/15 pt-12 sm:pt-16">
        <div className="space-y-8">
          {others.map((o) => (
            <div key={o.title}>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink">{o.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {o.links.map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition hover:border-ink/40 hover:text-ink">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand eyebrow="Next step" heading={ctaHeading} text={ctaText} where={where} />
    </>
  );
}
