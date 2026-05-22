"use client";

import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { heroContent, party } from "@/lib/content";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="section-padding container-editorial min-h-screen flex flex-col justify-end pt-32 md:pt-40"
      aria-labelledby="hero-heading"
    >
      <div className="border-b hairline pb-16 md:pb-24">
        <Image
          src="/assets/trinetra-niti-dal-symbols.png"
          alt="Trinetra Niti Dal symbol showing the third eye and scales of justice"
          width={512}
          height={512}
          priority
          className="h-20 w-20 object-contain opacity-90 md:h-28 md:w-28 lg:h-28 lg:w-28"
        />
        <Reveal delay={0}>
          <p className="font-grotesk mb-4 md:mb-8 text-xs font-semibold uppercase tracking-[0.12em] text-stone">
            {heroContent.eyebrow}
          </p>
        </Reveal>


        <Reveal delay={0.1}>
          <h1
            id="hero-heading"
            className="font-editorial text-display-hero font-normal text-charcoal"
          >
            {heroContent.title[0]}{" "}
            <em className="italic">{heroContent.italicWord}</em> Dal
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="font-grotesk mt-4 text-sm font-medium uppercase tracking-[0.08em] text-stone">
            {party.motto}
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal delay={0.3} className="lg:col-span-7">
          <p className="font-grotesk text-body-large max-w-2xl text-stone">
            {heroContent.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.4} className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:items-end lg:justify-end">
          <Button href="#manifesto" variant="primary">
            {heroContent.ctaPrimary}
          </Button>
          <Button href="#join" variant="outline">
            {heroContent.ctaSecondary}
          </Button>
        </Reveal>
      </div>

      <Reveal delay={0.5} className="mt-24 md:mt-32">
        <div className="relative aspect-4/5 w-full overflow-hidden bg-charcoal md:aspect-21/9">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `repeating-linear-gradient(
                90deg,
                transparent,
                transparent 80px,
                #333 80px,
                #333 81px
              )`,
            }}
            aria-hidden
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">

            <p className="font-editorial text-center text-3xl italic text-canvas/90 md:text-5xl lg:text-6xl">
              त्रिनेत्र — the eye that sees truth
            </p>
          </div>
        </div>
        <p className="font-grotesk mt-4 text-sm text-stone">
          {party.description}
        </p>
      </Reveal>
    </section>
  );
}
