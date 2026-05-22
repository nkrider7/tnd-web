"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { manifestoIntro, manifestoPillars } from "@/lib/content";

export default function Manifesto() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="manifesto"
      className="section-padding border-t hairline bg-charcoal text-canvas"
      aria-labelledby="manifesto-heading"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={manifestoIntro.eyebrow}
          title={manifestoIntro.title}
          italicWord={manifestoIntro.italicWord}
          description={manifestoIntro.description}
          dark
        />

        <div className="mt-20 space-y-px lg:mt-28">
          {manifestoPillars.map((pillar, index) => (
            <Reveal key={pillar.number} delay={index * 0.05}>
              <motion.article
                className="group grid gap-8 border-t border-canvas/20 py-12 md:grid-cols-12 md:gap-12 md:py-16 lg:py-20"
                whileHover={
                  prefersReducedMotion ? undefined : { x: 4 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="md:col-span-2">
                  <span
                    className="font-grotesk text-xs font-semibold uppercase tracking-[0.15em] text-canvas/50"
                    aria-hidden
                  >
                    {pillar.number}
                  </span>
                  <h3
                    id={index === 0 ? "manifesto-heading" : undefined}
                    className="font-editorial mt-4 text-3xl font-normal leading-tight md:text-4xl lg:text-5xl"
                  >
                    {pillar.title}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="font-grotesk text-body-large text-canvas/70">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="space-y-4 md:col-span-6">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-4 font-grotesk text-sm leading-relaxed text-canvas/80 md:text-base"
                    >
                      <span
                        className="mt-2 h-px w-6 shrink-0 bg-canvas/40"
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
