import Link from "next/link";
import { NEEDS, TECH, TOOL_PAGES } from "../../content/taxonomy";
import { site } from "../../content/site";
import { whatsapp } from "@/lib/contact";
import { getListedProjects } from "@/lib/projects";
import { Github, Linkedin } from "./Icons";

export default function Footer() {
  const c = site.contact;
  const projects = getListedProjects();
  const needs = Object.entries(NEEDS).filter(([id]) => projects.some((p) => p.needs.includes(id)));
  const tools = Object.keys(TOOL_PAGES).filter((id) => id in TECH && projects.some((p) => p.tech.includes(id)));
  const link = "text-muted transition hover:text-ink";
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-sm sm:px-6 md:grid-cols-[1.2fr_1.4fr_1fr]">
        <div>
          <p className="font-display text-xl font-medium text-ink">{site.name}</p>
          <p className="mt-1 text-muted">{site.role}</p>
          <div className="mt-4 flex items-center gap-4 text-muted">
            <a aria-label="GitHub" className="hover:text-ink" href={c.github} target="_blank" rel="noopener noreferrer"><Github /></a>
            <a aria-label="LinkedIn" className="hover:text-ink" href={c.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /></a>
          </div>
        </div>
        <nav aria-label="What I build">
          <p className="text-xs font-semibold uppercase tracking-widest text-faint">What I build</p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {needs.map(([id, n]) => (
              <li key={id}><Link href={`/solutions/${id}`} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Explore">
          <p className="text-xs font-semibold uppercase tracking-widest text-faint">Explore</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/for/small-business" className={link}>For small businesses</Link></li>
            <li><Link href="/projects" className={link}>All projects</Link></li>
            <li><Link href="/about" className={link}>About me</Link></li>
            <li><Link href="/#work" prefetch={false} className={link}>Search my work</Link></li>
            <li><Link href="/#about" prefetch={false} className={link}>About</Link></li>
            {c.upwork && <li><a className={link} href={c.upwork} target="_blank" rel="noopener noreferrer">Upwork profile</a></li>}
            {c.youtube && <li><a className={link} href={c.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>}
            {whatsapp() && <li><a className={link} href={whatsapp()!} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
            <li><a className={link} href={`mailto:${c.email}`}>{c.email}</a></li>
          </ul>
        </nav>
      </div>
      <nav aria-label="Tools" className="border-t border-ink/15">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-sm sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-faint">Tools</span>
          {tools.map((id) => (
            <Link key={id} href={`/tools/${id}`} className={link}>{TECH[id].label}</Link>
          ))}
        </p>
      </nav>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-faint sm:px-6">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
