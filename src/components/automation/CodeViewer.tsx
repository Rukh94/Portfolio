"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CheckCircle2, Copy, FileCode2, Info } from "lucide-react";
import { automationSnippets } from "@/data/automation";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";
import { cn } from "@/lib/cn";

export function CodeViewer() {
  const [activeId, setActiveId] = useState(automationSnippets[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const active =
    automationSnippets.find((item) => item.id === activeId) ?? automationSnippets[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopiedId(active.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const lines = active.code.split("\n");

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-carton-300/25 bg-carton-950 text-white shadow-portrait-frame">
      {/* Top tab bar */}
      <div className="flex flex-col gap-3 border-b border-carton-300/15 bg-carton-dark px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div
          role="tablist"
          aria-label="Automation code examples"
          className="flex flex-wrap items-center gap-1.5"
        >
          {automationSnippets.map((snippet) => {
            const isActive = snippet.id === active.id;
            return (
              <button
                key={snippet.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(snippet.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                  isActive ? "text-carton-950" : "text-carton-300 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="code-tab-pill"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-carton-300"
                  />
                )}
                <span className="relative z-10">{snippet.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-carton-300/30 bg-carton-950 px-3.5 py-1.5 font-mono text-[11px] text-carton-200 transition-colors hover:border-carton-300 hover:text-white"
        >
          {copiedId === active.id ? (
            <>
              <Check className="h-3.5 w-3.5 text-carton-300" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Snippet
            </>
          )}
        </button>
      </div>

      {/* Main content area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.48fr]"
        >
          {/* Context Sidebar */}
          <div className="flex flex-col justify-between border-b border-carton-300/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-carton-300/25 bg-carton-dark px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-carton-300">
                <FileCode2 className="h-3 w-3" />
                {active.language} • {active.framework}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {active.category}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-carton-200">
                {active.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-carton-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carton-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-xl border border-carton-300/20 bg-carton-dark/80 p-3 text-[11px] leading-relaxed text-carton-300">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carton-400" />
              <span>{active.originNote}</span>
            </div>
          </div>

          {/* Code Display */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-carton-300/15 bg-carton-dark/40 px-5 py-2.5 font-mono text-[11px] text-carton-300">
              <span>{active.fileName}</span>
              <span className="text-carton-400">{lines.length} lines</span>
            </div>
            <div className="code-scroll overflow-x-auto p-5 sm:p-6">
              <pre className="font-mono text-[12.5px] leading-6 text-carton-100">
                <code>
                  {lines.map((line, idx) => (
                    <div key={`${active.id}-${idx}`} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="w-6 shrink-0 select-none text-right text-carton-500"
                      >
                        {idx + 1}
                      </span>
                      <span className="whitespace-pre">{line || " "}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
