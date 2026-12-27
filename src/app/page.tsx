import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { BentoParallaxStrip } from "@/components/motion/BentoParallaxStrip";
import { CornerParallaxLayer } from "@/components/motion/CornerParallaxLayer";
import { OverlappingSheet } from "@/components/motion/OverlappingSheet";
import { StackingCardDeck } from "@/components/motion/StackingCardDeck";
import { CodeViewer } from "@/components/automation/CodeViewer";
import { expertiseHighlights, keyAchievements } from "@/data/experience";
import { professionalProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const featuredProjects = professionalProjects.filter((p) => p.featuredOnHome);

  return (
    <>
      {/* 1. Monolithic Dark-Carton Hero with Overlapping Studio Portrait */}
      <HeroSection />

      {/* 2. Opposing 2x4 Scroll-Drifting Verified Highlights Bento Strip */}
      <BentoParallaxStrip />

      {/* 3. Centered ABOUT Statement Band with 4 Corner Depth Nodes */}
      <CornerParallaxLayer>
        <section
          aria-labelledby="about-heading"
          className="relative z-20 mx-auto flex min-h-[560px] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center md:min-h-[640px] lg:py-32"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-carton-300">
            6+ Years of Quality Engineering
          </p>
          <h2
            id="about-heading"
            className="mt-4 font-display text-5xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
          >
            About Me
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-carton-200 sm:text-lg">
            {siteConfig.summary}
          </p>

          {/* Industries strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {siteConfig.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-carton-300/25 bg-carton-dark/90 px-3.5 py-1.5 font-mono text-[11px] text-carton-200"
              >
                {industry}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full bg-carton-500 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
            >
              Full Experience &amp; Skills
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/experience#contact"
              className="inline-flex items-center gap-2 rounded-full border border-carton-300/40 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-carton-950"
            >
              Start a Conversation
            </Link>
          </div>
        </section>
      </CornerParallaxLayer>

      {/* 4. Signature White Rounded-Top Sheet: Expertise (Numbered 01–05 Rows) */}
      <OverlappingSheet variant="light" id="expertise" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-paper-border pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-600">
                Core Capabilities
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-carton-900 sm:text-5xl lg:text-6xl">
                Expertise
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-carton-700 sm:text-base">
              Full-lifecycle quality engineering built around risk-based strategy, reliable test
              automation, and measurable release confidence.
            </p>
          </div>

          {/* Numbered Editorial Rows matching the Reel's Services sheet */}
          <div className="divide-y divide-paper-border">
            {expertiseHighlights.map((item) => (
              <div
                key={item.index}
                className="group grid grid-cols-1 gap-5 py-8 transition-colors hover:bg-paper-soft/80 sm:grid-cols-[88px_1fr_auto] sm:items-center sm:px-4 lg:py-10"
              >
                <span className="font-display text-3xl font-extrabold tracking-tight text-carton-600 transition-colors group-hover:text-carton-900 sm:text-4xl">
                  {item.index}
                </span>

                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-carton-900 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-carton-700">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:max-w-[260px] sm:justify-end">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-carton-200 bg-carton-50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-carton-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Impact Row */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {keyAchievements.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-paper-border bg-paper-soft p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-carton-600">
                  {item.source}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-carton-900 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-carton-800">{item.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-carton-700">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </OverlappingSheet>

      {/* 5. Signature Dark-Carton Rounded-Top Sheet: Sticky-Stacking Project Deck */}
      <OverlappingSheet variant="dark" id="selected-work" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-300">
                Verified Products Tested
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-carton-300/45 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-carton-500 hover:border-carton-500 hover:text-carton-950"
            >
              View All 6 Case Studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <StackingCardDeck projects={featuredProjects} />
        </div>
      </OverlappingSheet>

      {/* 6. Cream Rounded-Top Sheet: Automation Highlights */}
      <OverlappingSheet variant="cream" id="automation-preview" className="pb-28 pt-20 lg:pb-36 lg:pt-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-700">
                Test Automation Engineering
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-carton-900 sm:text-5xl">
                Automation Highlights
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-carton-800 sm:text-base">
                Inspect representative Playwright, Postman/Newman, GitHub Actions, and k6 patterns
                reflecting the architecture I apply to keep releases fast and predictable.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects#automation"
                className="inline-flex items-center gap-2 rounded-full bg-carton-950 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-carton-700"
              >
                Explore Automation Lab
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-carton-400 bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-carton-900 transition-colors hover:border-carton-900"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <CodeViewer />
        </div>
      </OverlappingSheet>
    </>
  );
}
