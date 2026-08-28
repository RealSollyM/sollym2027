import { testimonials } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function Testimonials() {
  return (
    <section id="words" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              06 — Colleagues
            </p>
          </Reveal>
          <ul className="grid gap-12">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <Reveal delay={i * 0.08}>
                  <blockquote>
                    <p className="font-serif text-xl leading-snug text-foreground sm:text-2xl">
                      {t.quote}
                    </p>
                    <footer className="mt-6 text-sm text-muted">
                      — {t.name}
                    </footer>
                  </blockquote>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
