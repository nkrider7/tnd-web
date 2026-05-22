"use client";

import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ctaContent } from "@/lib/content";

export default function JoinCta() {
  return (
    <section
      id="join"
      className="section-padding border-t hairline bg-canvas"
      aria-labelledby="join-heading"
    >
      <div className="container-editorial">
        <div className="grid items-end gap-16 lg:grid-cols-2">
          <SectionHeading
            eyebrow={ctaContent.eyebrow}
            title={ctaContent.title}
            italicWord={ctaContent.italicWord}
            description={ctaContent.description}
          />

          <Reveal delay={0.3}>
            <div className="flex flex-col gap-6 border-t hairline pt-12 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-16 lg:pt-0">
              <h3 id="join-heading" className="sr-only">
                Join Trinetra Niti Dal
              </h3>
              <p className="font-grotesk text-sm uppercase tracking-[0.1em] text-stone">
                Take the first step toward conscious citizenship
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button href="mailto:join@trinetranitidal.org" variant="primary">
                  {ctaContent.primaryCta}
                </Button>
                <Button href="mailto:volunteer@trinetranitidal.org" variant="outline">
                  {ctaContent.secondaryCta}
                </Button>
              </div>
              <p className="font-grotesk text-sm text-stone">
                उत्तिष्ठत जाग्रत — Arise, awake, and stop not till the goal is
                reached.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
