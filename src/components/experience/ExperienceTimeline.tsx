"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";
import { cn } from "@/lib/cn";

export function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string>(experiences[0].id);
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "end 30%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={railRef} className="relative pl-6 sm:pl-10">
      {/* Static vertical track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2 top-2 w-[2px] rounded-full bg-carton-200 sm:left-3"
      />
      {/* Scroll-driven carton fill progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-2 left-2 top-2 w-[2px] origin-top rounded-full bg-carton-600 sm:left-3"
      />

      <div className="space-y-6">
        {experiences.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div key={item.id} className="relative">
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[31px]",
                  isOpen
                    ? "border-carton-950 bg-carton-500"
                    : "border-carton-400 bg-white"
                )}
              />

              <article
                className={cn(
                  "overflow-hidden rounded-[1.5rem] border transition-all duration-300",
                  isOpen
                    ? "border-carton-400 bg-white shadow-kraft-sm"
                    : "border-paper-border bg-paper-soft hover:border-carton-300"
                )}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-600">
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-carton-100 px-2.5 py-0.5 font-mono text-[10px] text-carton-700">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-carton-900">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-carton-700">
                      {item.role} — <span className="font-normal text-carton-600">{item.domain}</span>
                    </p>
                  </div>

                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300",
                      isOpen
                        ? "rotate-180 border-carton-950 bg-carton-950 text-white"
                        : "border-paper-border bg-white text-carton-900"
                    )}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-paper-border px-5 pb-6 pt-5 sm:px-6">
                        <p className="text-sm leading-relaxed text-carton-800">{item.summary}</p>

                        <ul className="mt-4 space-y-2.5">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-carton-800"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-carton-500"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-carton-200 bg-carton-50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-carton-800"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
