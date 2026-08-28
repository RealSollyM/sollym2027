import { writing } from "@/data/site";
import { Reveal } from "@/components/reveal";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              05 — Writing
            </p>
          </Reveal>
          <div>
            <Reveal>
              <p className="max-w-xl text-lg text-muted">
                Novels and reader-shaped fiction alongside the engineering
                work.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {writing.map((book, i) => (
                <li key={book.title}>
                  <Reveal delay={i * 0.08}>
                    <article className="flex h-full flex-col rounded-xl bg-card p-6 shadow-[0_0_0_1px_rgb(255_255_255_/_0.08)]">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted">
                        {book.year} · {book.press}
                      </p>
                      <h3 className="mt-4 font-serif text-3xl text-foreground">
                        {book.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {book.summary}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
