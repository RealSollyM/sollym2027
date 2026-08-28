import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-serif text-xl text-foreground">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            {site.title} · {site.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {site.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
          <Link
            to="/cv"
            className="transition-colors duration-150 hover:text-foreground"
          >
            CV
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 text-xs text-muted sm:px-8">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
