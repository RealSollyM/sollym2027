import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Skills } from "@/components/skills";
import { Testimonials } from "@/components/testimonials";
import { Writing } from "@/components/writing";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to work
      </a>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Writing />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
