import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Download, Github } from "lucide-react";
import { OverlappingSheet } from "@/components/motion/OverlappingSheet";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { CodeViewer } from "@/components/automation/CodeViewer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore verified QA engineering case studies across AI supply chain, FinTech, HealthTech, e-pharmacy, SaaS, and CRM platforms, plus test automation patterns.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Dark-Carton Page Hero */}
      <section className="relative overflow-hidden bg-carton-950 px-6 pb-20 pt-32 text-white bg-corrugated-dark lg:px-8 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-carton-300">
                Page 02 • Real-World Quality Engineering
              </p>
              <h1 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                Projects &amp;
                <br />
                <span className="text-carton-300">Case Studies</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-carton-200">
                Six verified professional engagements across AI supply chain, FinTech payments,
                HealthTech, e-pharmacy, field service SaaS, and pharmaceutical CRM—plus a dedicated
                automation showcase clearly separated from personal repositories.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#automation"
                className="inline-flex items-center gap-2 rounded-full bg-carton-500 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
              >
                Jump to Automation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFileName}
                className="inline-flex items-center gap-2 rounded-full border border-carton-300/40 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-carton-950"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rounded-Top Crisp White Sheet: Interactive Projects Gallery */}
      <OverlappingSheet variant="light" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-paper-border bg-paper-soft p-12 text-center font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
                Loading case studies...
              </div>
            }
          >
            <ProjectsExplorer />
          </Suspense>
        </div>
      </OverlappingSheet>

      {/* Rounded-Top Dark-Carton Sheet: Test Automation Code Viewer */}
      <OverlappingSheet
        variant="dark"
        id="automation"
        className="pb-28 pt-20 lg:pb-36 lg:pt-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-300">
                Test Automation Engineering
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-white sm:text-5xl">
                Interactive Code Inspector
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-carton-200 sm:text-base">
                Browse representative Playwright, Postman/Newman, GitHub Actions, and k6 scripts
                modeling real testing patterns while keeping proprietary client code private.
              </p>
            </div>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-carton-300/40 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-carton-500 hover:border-carton-500 hover:text-carton-950"
            >
              <Github className="h-4 w-4" />
              github.com/Rukh94
            </a>
          </div>

          <CodeViewer />

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-carton-300/20 bg-carton-dark p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-carton-200">
              Looking for full career history, leadership metrics, and contact details?
            </p>
            <Link
              href="/experience"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
            >
              View Experience
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </OverlappingSheet>
    </>
  );
}
