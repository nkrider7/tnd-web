import Link from "next/link";
import { footerContent, party } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-charcoal text-canvas">
      <div className="container-editorial section-padding !py-16 md:!py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-grotesk text-sm font-semibold uppercase tracking-[0.08em]">
              {party.name}
            </p>
            <p className="font-grotesk mt-4 max-w-sm text-sm leading-relaxed text-canvas/60">
              {footerContent.disclaimer}
            </p>
          </div>

          <nav
            className="md:col-span-3"
            aria-label="Footer navigation"
          >
            <ul className="flex flex-col gap-3">
              {footerContent.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-grotesk text-xs font-medium uppercase tracking-[0.1em] text-canvas/70 transition-colors duration-500 hover:text-canvas"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 md:text-right">
            <p className="font-editorial text-2xl italic text-canvas/80">
              {party.motto}
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-canvas/20 pt-8">
          <p className="font-grotesk text-xs text-canvas/50">
            {footerContent.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
