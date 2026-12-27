"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, Layers, ShieldCheck, Wrench, X } from "lucide-react";
import type { CaseStudy } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";
import { BlueprintCardVisual } from "@/components/ui/BlueprintCardVisual";

interface CaseStudyDrawerProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-carton-950/75 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto bg-paper text-carton-900 shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-paper-border bg-paper/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-carton-600">
                  Case Study {project.index}
                </span>
                <span className="rounded-full bg-carton-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-carton-700">
                  {project.origin === "professional" ? "Professional" : "Personal"}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper-border bg-paper-soft text-carton-900 transition-colors hover:bg-carton-950 hover:text-white"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-8 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
                  {project.industryLabel} • {project.period} • {project.location}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-3xl font-extrabold tracking-tight text-carton-900 sm:text-4xl"
                >
                  {project.name}
                </h2>
                <p className="mt-2 text-base font-medium text-carton-700">
                  {project.role} — {project.subtitle}
                </p>
              </div>

              <BlueprintCardVisual project={project} compact />

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-paper-border bg-paper-soft p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
                    1. What the Product Does
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-carton-800">
                    {project.sections.overview}
                  </p>
                </div>
                <div className="rounded-2xl border border-paper-border bg-paper-soft p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
                    2. Problem Solved
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-carton-800">
                    {project.sections.problemSolved}
                  </p>
                </div>
              </div>

              <SectionBlock
                icon={ShieldCheck}
                title="3. QA Responsibilities"
                items={project.sections.responsibilities}
              />

              <SectionBlock
                icon={Layers}
                title="4. Testing Activities & Methodologies"
                items={project.sections.testingActivities}
              />

              <SectionBlock
                icon={AlertCircle}
                title="5. Challenges & Defects Uncovered"
                items={project.sections.challengesAndDefects}
              />

              <SectionBlock
                icon={Wrench}
                title="6. Automation & CI Implementation"
                items={project.sections.automationImplemented}
              />

              {/* Tools */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
                  7. Tools & Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.sections.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-carton-200 bg-carton-50 px-3.5 py-1.5 font-mono text-xs text-carton-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Outcomes */}
              <div className="rounded-2xl border border-carton-300/30 bg-carton-950 p-6 text-white">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-carton-300">
                  8. Verified Outcomes
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.sections.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-carton-100">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-carton-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function SectionBlock({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-carton-600">
        <Icon className="h-4 w-4 text-carton-600" />
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 border-b border-paper-border/70 pb-2.5 text-sm leading-relaxed text-carton-800 last:border-b-0 last:pb-0"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-carton-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
