"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

interface SplashScreenProps {
  imageSrc?: string;
  alt?: string;
  durationMs?: number;
  label?: string;
}

export default function SplashScreen({
  imageSrc = "/assets/circle.png",
  alt = "Trinetra Niti Dal third eye symbol",
  durationMs = 1800,
  label = "Trinetra Niti Dal",
}: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [durationMs]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Trinetra Niti Dal website"
          className="fixed inset-0 z-100 grid place-items-center bg-canvas text-charcoal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-8 px-6 text-center">
            <motion.div
              className="relative grid h-44 w-44 place-items-center md:h-56 md:w-56"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, rotate: 360 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.4 }
                  : {
                      opacity: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                      rotate: {
                        duration: 1.8,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
              }
            >
              <Image
                src={imageSrc}
                alt={alt}
                width={512}
                height={512}
                priority
                className="h-full w-full object-contain"
              />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.9,
                delay: prefersReducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="font-grotesk text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/70">
                {label}
              </p>
              <p className="font-editorial mt-3 text-3xl italic text-charcoal md:text-5xl">
                Vision awakens
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
