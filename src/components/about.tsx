import { about, site } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[200px_1fr] lg:gap-16">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
            01 — About
          </p>
        </Reveal>
        <div className="max-w-2xl">
          <Reveal>
            <blockquote className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
              {site.quote}
            </blockquote>
          </Reveal>
          <div className="mt-10 space-y-5 text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 24)} delay={0.05 * (i + 1)}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <ul className="mt-10 flex flex-wrap gap-2">
              {about.practices.map((item) => (
                <li
                  key={item}
                  className="rounded-full px-3.5 py-1.5 text-xs text-foreground shadow-[0_0_0_1px_rgb(255_255_255_/_0.1)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
