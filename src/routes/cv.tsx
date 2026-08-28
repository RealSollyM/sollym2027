import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import type { ReactNode } from "react";
import {
  education,
  experience,
  moreProjects,
  projects,
  site,
  skillGroups,
  testimonials,
  writing,
} from "@/data/site";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/cv")({ component: CvPage });

function CvPage() {
  return (
    <div className="min-h-dvh">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 print:max-w-none print:px-0 print:py-0">
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">
            A print-ready curriculum vitae.{" "}
            <Link
              to="/"
              className="text-foreground underline-offset-4 hover:underline"
            >
              Back to portfolio
            </Link>
          </p>
          <Button type="button" variant="outline" onClick={() => window.print()}>
            <Printer className="size-4" />
            Print / save PDF
          </Button>
        </div>

        <header className="border-b border-border pb-8">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">
            Curriculum Vitae
          </p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight text-foreground">
            {site.name}
          </h1>
          <p className="mt-2 text-lg text-muted">{site.headline}</p>
          <p className="mt-4 max-w-2xl text-sm text-muted">{site.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/RealSollyM">LinkedIn</a>
            </li>
            <li>
              <a href="https://github.com/RealSollyM">GitHub</a>
            </li>
          </ul>
        </header>

        <CvSection title="Experience">
          <ol className="space-y-8">
            {experience.map((role) => (
              <li key={`${role.company}-${role.dates}`}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-medium text-foreground">{role.title}</h3>
                  <p className="text-sm text-muted">{role.dates}</p>
                </div>
                <p className="text-sm text-muted">{role.company}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                  {role.bullets.map((b) => (
                    <li key={b.slice(0, 32)}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </CvSection>

        <CvSection title="Selected work">
          <ul className="space-y-4">
            {projects.map((p) => (
              <li key={p.slug}>
                <p className="font-medium text-foreground">
                  {p.name}{" "}
                  <span className="font-normal text-muted">· {p.year}</span>
                </p>
                <p className="text-sm text-muted">{p.summary}</p>
              </li>
            ))}
            {moreProjects.map((p) => (
              <li key={p.name} className="text-sm">
                <span className="text-foreground">{p.name}</span>
                <span className="text-muted"> — {p.meta}</span>
              </li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Skills">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.name}>
                <h3 className="text-sm font-medium text-foreground">{g.name}</h3>
                <p className="mt-1 text-sm text-muted">{g.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </CvSection>

        <CvSection title="Education">
          <ul className="space-y-3">
            {education.map((ed) => (
              <li key={ed.school}>
                <p className="text-foreground">{ed.school}</p>
                <p className="text-sm text-muted">{ed.detail}</p>
              </li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Writing">
          <ul className="space-y-3">
            {writing.map((w) => (
              <li key={w.title}>
                <p className="text-foreground">
                  {w.title}{" "}
                  <span className="text-muted">
                    ({w.press}, {w.year})
                  </span>
                </p>
                <p className="text-sm text-muted">{w.summary}</p>
              </li>
            ))}
          </ul>
        </CvSection>

        <CvSection title="Recommendations">
          <ul className="space-y-6">
            {testimonials.map((t) => (
              <li key={t.name}>
                <p className="text-sm italic text-muted">“{t.quote}”</p>
                <p className="mt-2 text-sm text-foreground">— {t.name}</p>
              </li>
            ))}
          </ul>
        </CvSection>
      </main>
      <SiteFooter />
    </div>
  );
}

function CvSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-border py-8">
      <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
