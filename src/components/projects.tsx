import { ArrowUpRight } from "lucide-react";
import { moreProjects, projects } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              02 — Selected work
            </p>
          </Reveal>
          <Reveal>
            <p className="max-w-xl text-lg text-muted">
              Products I have founded, architected, or led — from social
              platforms and multi-tenant CRM to insurance, hospitality, and
              investment systems.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 space-y-16">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Reveal>
                <article className="grid items-start gap-6 lg:grid-cols-2 lg:gap-12">
                  <div
                    className={
                      index % 2 === 1 ? "lg:order-2" : undefined
                    }
                  >
                    <div className="overflow-hidden rounded-xl bg-card shadow-[0_0_0_1px_rgb(255_255_255_/_0.08)]">
                      <img
                        src={project.image}
                        alt=""
                        className="aspect-video w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">
                      {String(index + 1).padStart(2, "0")} · {project.year}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 hover:text-accent"
                        >
                          {project.name}
                          <ArrowUpRight className="size-5 opacity-60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        project.name
                      )}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{project.role}</p>
                    <p className="mt-4 max-w-md text-muted">{project.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full px-3 py-1 text-xs text-muted shadow-[0_0_0_1px_rgb(255_255_255_/_0.08)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className="mt-20">
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Also shipped
            </h3>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {moreProjects.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-sm text-muted">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
