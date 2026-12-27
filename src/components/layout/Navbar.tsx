"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-carton-300/20 bg-carton-950/95 backdrop-blur-md"
          : "bg-carton-950/75 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Monogram / Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-white focus-visible:outline-carton-400"
          aria-label="Farouk Abdulganiyu — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-carton-300/40 bg-carton-dark font-display text-sm font-bold tracking-tight text-carton-200 transition-colors group-hover:bg-carton-500 group-hover:text-carton-950">
            {siteConfig.shortName}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
            Farouk Abdulganiyu
          </span>
        </Link>

        {/* Exactly 3 Primary Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                  active ? "text-carton-950" : "text-carton-200 hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CV Download CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.cvPath}
            download={siteConfig.cvFileName}
            className="hidden items-center gap-2 rounded-full border border-carton-300/40 bg-carton-500 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-carton-950 transition-colors hover:bg-carton-300 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-carton-300/30 bg-carton-dark text-white md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-carton-300/20 bg-carton-950 md:hidden"
          >
            <div className="space-y-2 px-4 py-5">
              {siteConfig.nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "block rounded-2xl px-4 py-3 font-mono text-sm uppercase tracking-[0.12em] transition-colors",
                      active
                        ? "bg-white text-carton-950"
                        : "text-carton-200 hover:bg-carton-dark hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFileName}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-carton-500 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-carton-950"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
