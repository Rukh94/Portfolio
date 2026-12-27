"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FolderGit2, Github, Info } from "lucide-react";
import {
  personalAutomationPlaceholder,
  professionalProjects,
  projectCategories,
  type CaseStudy,
  type ProjectCategory,
} from "@/data/projects";
import { BlueprintCardVisual } from "@/components/ui/BlueprintCardVisual";
import { CaseStudyDrawer } from "@/components/projects/CaseStudyDrawer";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";
import { cn } from "@/lib/cn";

export function ProjectsExplorer() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);

  // Deep-link support from Home page cards: /projects?project=synth
  useEffect(() => {
    const slug = searchParams.get("project");
    if (!slug) return;
    const found = professionalProjects.find((p) => p.id === slug);
    if (found) setActiveProject(found);
  }, [searchParams]);

  const filtered =
    selectedCategory === "All"
      ? professionalProjects
      : professionalProjects.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Interactive Filter Header */}
      <div className="mb-10 flex flex-col gap-6 border-b border-paper-border pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-carton-600">
            Professional Work • {filtered.length} of {professionalProjects.length} Products
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-4xl">
            Products Tested &amp; Case Studies
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-carton-700">
            Select any engagement to inspect the full 8-part case study covering scope, challenges,
            defects uncovered, automation implemented, and verified outcomes.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by industry"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                  isSelected
                    ? "text-white"
                    : "border border-paper-border bg-paper-soft text-carton-800 hover:border-carton-400"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-carton-950"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="group flex flex-col justify-between rounded-[1.75rem] border border-paper-border bg-paper-soft p-5 transition-shadow duration-300 hover:shadow-kraft sm:p-6"
            >
              <div>
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-paper-border pb-4">
                  <div className="flex items-start gap-3">
                    <span className="font-display text-2xl font-extrabold leading-none text-carton-600 sm:text-3xl">
                      {project.index}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-carton-950 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                          Professional
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-carton-600">
                          {project.industryLabel}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-carton-900">
                        {project.name}
                      </h3>
                      <p className="text-xs font-medium text-carton-700">
                        {project.role} • {project.period}
                      </p>
                    </div>
                  </div>
                </div>

                <BlueprintCardVisual project={project} compact />

                <p className="mt-5 text-sm leading-relaxed text-carton-800">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.sections.tools.slice(0, 5).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-carton-200 bg-white px-2.5 py-1 font-mono text-[10px] text-carton-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-paper-border pt-4">
                <span className="font-mono text-[11px] font-medium text-carton-700">
                  {project.headlineMetric} — {project.headlineMetricLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-carton-950 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-carton-700"
                >
                  Open Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Clearly Separated Personal / Open-Source Automation Section */}
      <div className="mt-20 rounded-[2rem] border border-carton-200 bg-paper-cream p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-5 border-b border-carton-200 pb-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-carton-400/50 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-carton-700">
              <FolderGit2 className="h-3.5 w-3.5" />
              Personal &amp; Open-Source • Separate from Client Work
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-carton-900 sm:text-3xl">
              {personalAutomationPlaceholder.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-carton-800">
              {personalAutomationPlaceholder.description}
            </p>
          </div>

          <a
            href={personalAutomationPlaceholder.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-carton-950 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-carton-700"
          >
            <Github className="h-4 w-4" />
            Visit github.com/Rukh94
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {personalAutomationPlaceholder.slots.map((slot) => (
            <div
              key={slot.index}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-carton-400 bg-white/80 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-carton-600">
                    {slot.index}
                  </span>
                  <span className="rounded-full bg-carton-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-carton-700">
                    Placeholder
                  </span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-carton-900">
                  {slot.title}
                </h4>
                <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-carton-700">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carton-500" />
                  <span>{slot.note}</span>
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {slot.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-paper-border bg-paper-soft px-2.5 py-0.5 font-mono text-[10px] text-carton-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
