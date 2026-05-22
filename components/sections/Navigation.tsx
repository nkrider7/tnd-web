"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, party } from "@/lib/content";
import Image from "next/image";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b hairline transition-colors duration-700 ${
        scrolled ? "bg-canvas/95 backdrop-blur-sm" : "bg-canvas"
      }`}
    >
      <nav
        className="container-editorial flex h-16 items-center justify-between px-6 md:h-20 md:px-10 lg:px-16"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="font-grotesk flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-charcoal"
        >
          <Image src="/assets/logo.png" alt="Trinetra Niti Dal symbol showing the third eye and scales of justice" width={512} height={512} priority className="h-8 w-8 object-contain opacity-90 md:h-12 md:w-12 lg:h-12 lg:w-12" />
          {party.shortName}
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-grotesk text-xs font-medium uppercase tracking-[0.1em] text-stone transition-colors duration-500 hover:text-charcoal"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="font-grotesk text-xs font-semibold uppercase tracking-[0.1em] text-charcoal md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      <motion.div
        id="mobile-menu"
        initial={false}
        animate={
          prefersReducedMotion
            ? { opacity: menuOpen ? 1 : 0 }
            : {
                height: menuOpen ? "auto" : 0,
                opacity: menuOpen ? 1 : 0,
              }
        }
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-t hairline bg-canvas md:hidden"
        hidden={!menuOpen}
      >
        <ul className="flex flex-col gap-6 px-6 py-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-grotesk text-sm font-medium uppercase tracking-[0.1em] text-charcoal"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </header>
  );
}
