import { ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { site, stack } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduce = useReducedMotion();
  const doubled = [...stack, ...stack];

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-16 lg:pt-16">
        <div>
          <motion.p
            className="text-xs font-medium uppercase tracking-[0.22em] text-muted"
            initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {site.location}
          </motion.p>
          <motion.h1
            className="mt-4 font-serif text-[clamp(3.25rem,12vw,7.5rem)] leading-[0.9] tracking-[-0.03em] text-foreground"
            initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Solly
            <br />
            Motsoane
          </motion.h1>
          <motion.p
            className="mt-6 max-w-md text-lg text-muted sm:text-xl"
            initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {site.title}. I architect SaaS and business automation — bridging
            what a company needs with software that actually ships.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button asChild>
              <a href="#contact">
                Start a conversation
                <ArrowDownRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/cv">View CV</Link>
            </Button>
          </motion.div>
        </div>

        <motion.figure
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end"
          initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="overflow-hidden rounded-xl bg-card shadow-[0_0_0_1px_rgb(255_255_255_/_0.08)]">
            <img
              src={site.portrait}
              alt="Portrait of Solly Motsoane"
              width={460}
              height={460}
              className="aspect-square w-full object-cover object-[center_20%]"
            />
          </div>
          <figcaption className="mt-3 text-xs text-muted">
            {site.handle} · {site.location}
          </figcaption>
        </motion.figure>
      </div>

      <div className="border-y border-border py-4">
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-10 pr-10 text-sm uppercase tracking-[0.18em] text-muted">
            {doubled.map((item, i) => (
              <span key={`${item}-${i}`} className="shrink-0">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
