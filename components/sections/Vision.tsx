"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { party, visionPillars } from "@/lib/content";

export default function Vision() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="vision"
      className="section-padding border-t hairline bg-canvas"
      aria-labelledby="vision-heading"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Our guiding light"
          title="Vision for the Republic"
          italicWord="Republic"
          description={party.tagline}
        />

        <div className="mt-20 grid gap-px bg-border md:grid-cols-2 lg:mt-28">
          {visionPillars.map((pillar, index) => (
            <Reveal key={pillar.sanskrit} delay={index * 0.1}>
              <motion.article
                className="group bg-canvas p-8 md:p-12 lg:p-16"
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { backgroundColor: "#f4f4f4" }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-editorial text-3xl italic text-stone md:text-4xl">
                  {pillar.sanskrit}
                </p>
                <h3
                  id={index === 0 ? "vision-heading" : undefined}
                  className="font-grotesk mt-6 text-lg font-medium tracking-tight text-charcoal md:text-xl"
                >
                  {pillar.title}
                </h3>
                <p className="font-grotesk mt-4 max-w-md text-base leading-relaxed text-stone">
                  {pillar.description}
                </p>
                <div className="mt-8 h-px w-12 bg-charcoal transition-all duration-700 group-hover:w-24" />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
