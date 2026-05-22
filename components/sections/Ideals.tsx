"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ideals, idealsContent } from "@/lib/content";

export default function Ideals() {
  return (
    <section
      id="ideals"
      className="section-padding border-t hairline bg-canvas"
      aria-labelledby="ideals-heading"
    >
      <div className="container-editorial">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <SectionHeading
            eyebrow={idealsContent.eyebrow}
            title={idealsContent.title}
            italicWord={idealsContent.italicWord}
            description={idealsContent.description}
          />

          <div className="flex flex-col gap-px bg-border">
            {ideals.map((ideal, index) => (
              <Reveal key={ideal.title} delay={index * 0.1}>
                <motion.article className="group relative overflow-hidden bg-canvas p-8 md:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3
                        id={index === 0 ? "ideals-heading" : undefined}
                        className="font-grotesk text-lg font-medium text-charcoal md:text-xl"
                      >
                        {ideal.title}
                      </h3>
                      <p className="font-grotesk mt-3 max-w-lg text-base leading-relaxed text-stone">
                        {ideal.description}
                      </p>
                    </div>
                    <span
                      className="font-editorial shrink-0 text-4xl italic text-stone/40 transition-colors duration-700 group-hover:text-charcoal/30"
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 h-px bg-charcoal"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.4,
                      delay: index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
