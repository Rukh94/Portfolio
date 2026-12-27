"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroBentoMetrics } from "@/data/experience";

export function BentoParallaxStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (topRowRef.current) {
        gsap.fromTo(
          topRowRef.current,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
      if (bottomRowRef.current) {
        gsap.fromTo(
          bottomRowRef.current,
          { xPercent: 4 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const topItems = heroBentoMetrics.slice(0, 4);
  const bottomItems = heroBentoMetrics.slice(4, 8);

  return (
    <section
      ref={containerRef}
      aria-label="Verified career highlights preview"
      className="relative overflow-hidden bg-carton-950 pb-16 pt-4 md:pb-24"
    >
      <div className="mx-auto max-w-[1440px] space-y-4 px-4 sm:px-6 lg:px-8">
        {/* Top Row — drifts gently right on scroll */}
        <div
          ref={topRowRef}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 will-change-transform"
        >
          {topItems.map((item, idx) => (
            <div
              key={item.tag}
              className={`group flex min-h-[156px] flex-col justify-between rounded-2xl border p-5 transition-transform duration-300 hover:-translate-y-1 ${
                idx % 2 === 0
                  ? "border-carton-300/20 bg-carton-dark text-white"
                  : "border-carton-200 bg-paper-soft text-carton-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                    idx % 2 === 0 ? "text-carton-300" : "text-carton-600"
                  }`}
                >
                  {item.tag}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    idx % 2 === 0
                      ? "bg-carton-500/20 text-carton-200"
                      : "bg-carton-100 text-carton-700"
                  }`}
                >
                  {item.source}
                </span>
              </div>
              <div className="mt-6">
                <p className="font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                  {item.metric}
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    idx % 2 === 0 ? "text-carton-300" : "text-carton-700"
                  }`}
                >
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row — drifts gently left on scroll */}
        <div
          ref={bottomRowRef}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 will-change-transform"
        >
          {bottomItems.map((item, idx) => (
            <div
              key={item.tag}
              className={`group flex min-h-[156px] flex-col justify-between rounded-2xl border p-5 transition-transform duration-300 hover:-translate-y-1 ${
                idx % 2 === 1
                  ? "border-carton-300/20 bg-carton-dark text-white"
                  : "border-carton-200 bg-carton-100 text-carton-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                    idx % 2 === 1 ? "text-carton-300" : "text-carton-700"
                  }`}
                >
                  {item.tag}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    idx % 2 === 1
                      ? "bg-carton-500/20 text-carton-200"
                      : "bg-white/80 text-carton-700"
                  }`}
                >
                  {item.source}
                </span>
              </div>
              <div className="mt-6">
                <p className="font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                  {item.metric}
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    idx % 2 === 1 ? "text-carton-300" : "text-carton-800"
                  }`}
                >
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
