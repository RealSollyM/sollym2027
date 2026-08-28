import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { site } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    const subject = encodeURIComponent(`Hello from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client.");
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              07 — Contact
            </p>
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <h2 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
                  Let’s build the next one.
                </h2>
                <p className="mt-4 max-w-sm text-muted">
                  Available for technical leadership, architecture, and product
                  work. Based in Pretoria, working wherever the problem is.
                </p>
                <ul className="mt-8 space-y-3 text-sm">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-foreground underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.phoneHref}
                      className="text-foreground underline-offset-4 hover:underline"
                    >
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted underline-offset-4 hover:text-foreground hover:underline"
                    >
                      WhatsApp
                    </a>
                  </li>
                </ul>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-foreground"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
                    Name
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="h-11 w-full rounded-md bg-card px-3 text-sm text-foreground shadow-[0_0_0_1px_rgb(255_255_255_/_0.1)] outline-none transition-[box-shadow] duration-150 placeholder:text-muted focus:shadow-[0_0_0_1px_rgb(216_212_203_/_0.7)]"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="h-11 w-full rounded-md bg-card px-3 text-sm text-foreground shadow-[0_0_0_1px_rgb(255_255_255_/_0.1)] outline-none transition-[box-shadow] duration-150 placeholder:text-muted focus:shadow-[0_0_0_1px_rgb(216_212_203_/_0.7)]"
                    placeholder="you@company.com"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
                    Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full resize-y rounded-md bg-card px-3 py-3 text-sm text-foreground shadow-[0_0_0_1px_rgb(255_255_255_/_0.1)] outline-none transition-[box-shadow] duration-150 placeholder:text-muted focus:shadow-[0_0_0_1px_rgb(216_212_203_/_0.7)]"
                    placeholder="What should we talk about?"
                  />
                </label>
                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
