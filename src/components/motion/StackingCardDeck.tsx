"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/projects";
import { BlueprintCardVisual } from "@/components/ui/BlueprintCardVisual";

interface StackingCardDeckProps {
  projects: CaseStudy[];
}

/**
 * Signature Reel project sequence:
 * Full-width bordered numbered dark-carton cards with 3-tile bento collage
 * that smoothly stack as visitors scroll down.
 */
export function StackingCardDeck({ projects }: StackingCardDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        const nextCard = cards[index + 1];
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 82%",
            end: "top 24%",
            scrub: 0.5,
          },
        });
      });
    }, deckRef);

    return () => ctx.revert();
  }, [projects]);

  return (
    <div ref={deckRef} className="space-y-8 lg:space-y-12">
      {projects.map((project, idx) => (
        <article
          key={project.id}
          data-stack-card
          style={{ top: `${Math.min(88 + idx * 18, 150)}px` }}
          className="origin-top rounded-[1.75rem] border border-carton-300/25 bg-carton-dark p-5 shadow-portrait-frame will-change-transform sm:p-7 lg:sticky lg:p-8"
        >
          {/* Card Header matching Reel layout: Index + Label/Title + Outlined Pill CTA */}
          <div className="mb-6 flex flex-col gap-4 border-b border-carton-300/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-carton-300 sm:text-5xl">
                {project.index}
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-carton-400">
                  Professional • {project.industryLabel}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-carton-300/25 bg-carton-950/70 px-3.5 py-1.5 font-mono text-xs text-carton-200">
                {project.headlineMetric}
              </span>
              <Link
                href={`/projects?project=${project.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-carton-400 hover:bg-carton-500 hover:text-carton-950"
              >
                Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 3-Tile Bento Visual Layout: 2 small stacked left + 1 dominant right */}
          <BlueprintCardVisual project={project} />

          <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-carton-200">
              {project.shortDescription}
            </p>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-carton-400">
              {project.period}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
