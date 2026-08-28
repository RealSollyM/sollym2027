import { education, site, skillGroups } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              04 — Practice
            </p>
          </Reveal>
          <div>
            <div className="grid gap-10 sm:grid-cols-2">
              {skillGroups.map((group, i) => (
                <Reveal key={group.name} delay={i * 0.05}>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      {group.name}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md bg-card px-3 py-1.5 text-sm text-muted shadow-[0_0_0_1px_rgb(255_255_255_/_0.06)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
                    Education
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {education.map((ed) => (
                      <li key={ed.school}>
                        <p className="text-foreground">{ed.school}</p>
                        <p className="text-sm text-muted">{ed.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
                    At a glance
                  </h3>
                  <ul className="mt-4 grid grid-cols-2 gap-4">
                    {site.stats.map((stat) => (
                      <li key={stat.label}>
                        <p className="font-serif text-3xl text-foreground">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-sm text-muted">{stat.label}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
