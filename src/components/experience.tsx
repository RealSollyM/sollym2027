import { experience } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              03 — Experience
            </p>
          </Reveal>
          <Reveal>
            <p className="max-w-xl text-lg text-muted">
              Two decades across product studios, insurance, compensation
              platforms, and hospitality SaaS — plus the companies I still run.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14">
          {experience.map((role, i) => (
            <li key={`${role.company}-${role.dates}`} className="relative">
              <Reveal delay={i * 0.04}>
                <article className="grid gap-4 border-t border-border py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
                  <div>
                    <p className="font-serif text-3xl tracking-tight text-foreground">
                      {role.dates.match(/\d{4}/)?.[0]}
                    </p>
                    <p className="mt-1 text-sm text-muted">{role.dates}</p>
                    {role.current ? (
                      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-accent">
                        Current
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-muted">{role.company}</p>
                    <ul className="mt-5 space-y-3 text-sm text-muted">
                      {role.bullets.map((b) => (
                        <li key={b.slice(0, 40)} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
