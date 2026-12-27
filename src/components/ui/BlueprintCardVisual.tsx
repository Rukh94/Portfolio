import { CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import type { CaseStudy } from "@/data/projects";

interface BlueprintCardVisualProps {
  project: CaseStudy;
  compact?: boolean;
}

/**
 * 3-tile rounded bento collage inspired by the Reel's project cards:
 * 2 smaller stacked frames on the left + 1 dominant hero frame on the right.
 * Strictly rendered as clearly labeled NDA-safe architectural blueprints
 * in White & Carton Brown — never misrepresented as real product screenshots.
 */
export function BlueprintCardVisual({ project, compact = false }: BlueprintCardVisualProps) {
  const heightClass = compact ? "min-h-[104px]" : "min-h-[132px] lg:min-h-[154px]";

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-[0.82fr_1.45fr]">
      {/* Left column: 2 stacked smaller tiles */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
        <div
          className={`flex ${heightClass} flex-col justify-between rounded-2xl border border-carton-200 bg-paper-soft p-4 text-carton-900`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-carton-600">
              Scope 01
            </span>
            <Layers className="h-4 w-4 text-carton-600" />
          </div>
          <div>
            <p className="font-display text-sm font-bold leading-snug sm:text-base">
              {project.blueprintTags[0]}
            </p>
            <p className="mt-1 font-mono text-[10px] text-carton-600">
              {project.sections.tools.slice(0, 2).join(" • ")}
            </p>
          </div>
        </div>

        <div
          className={`flex ${heightClass} flex-col justify-between rounded-2xl border border-carton-300/35 bg-carton-200 p-4 text-carton-900`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-carton-700">
              Scope 02
            </span>
            <ShieldCheck className="h-4 w-4 text-carton-700" />
          </div>
          <div>
            <p className="font-display text-sm font-bold leading-snug sm:text-base">
              {project.blueprintTags[1]}
            </p>
            <p className="mt-1 font-mono text-[10px] text-carton-700">
              {project.sections.tools.slice(2, 4).join(" • ") || project.category}
            </p>
          </div>
        </div>
      </div>

      {/* Right column: dominant visual blueprint tile */}
      <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-carton-300/30 bg-carton-500 p-5 text-carton-950 carton-grid-light sm:p-6 lg:min-h-[320px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-carton-950 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
            {project.blueprintTags[2]}
          </span>
          <span className="rounded-full border border-carton-950/25 bg-white/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-carton-900">
            Visual Blueprint
          </span>
        </div>

        <div className="my-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-carton-900/80">
            Verified Impact Highlight
          </p>
          <p className="mt-1 font-display text-4xl font-extrabold leading-none tracking-tight text-carton-950 sm:text-5xl">
            {project.headlineMetric}
          </p>
          <p className="mt-2 font-sans text-sm font-medium text-carton-900">
            {project.headlineMetricLabel}
          </p>
        </div>

        {/* Mini verified outcome strip */}
        <div className="space-y-1.5 border-t border-carton-950/15 pt-3">
          {project.sections.outcomes.slice(0, 2).map((outcome) => (
            <div key={outcome} className="flex items-start gap-2 text-xs text-carton-950">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carton-950" />
              <span className="leading-snug">{outcome}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 font-mono text-[10px] text-carton-950/70">
          {project.blueprintNote}
        </p>
      </div>
    </div>
  );
}
