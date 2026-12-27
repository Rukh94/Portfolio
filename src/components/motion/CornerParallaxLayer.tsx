"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Box, Braces, MousePointer2, ShieldCheck } from "lucide-react";

interface CornerParallaxLayerProps {
  children: React.ReactNode;
}

export function CornerParallaxLayer({ children }: CornerParallaxLayerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const directions = [
        { y: -38, r: -8 },
        { y: 42, r: 10 },
        { y: -30, r: 8 },
        { y: 36, r: -9 },
      ];

      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        const dir = directions[i] ?? { y: 30, r: 5 };
        gsap.fromTo(
          el,
          { y: -dir.y * 0.5, rotation: -dir.r * 0.4 },
          {
            y: dir.y,
            rotation: dir.r,
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
    }, wrapperRef);

    // Subtle desktop pointer parallax on hover
    const container = wrapperRef.current;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const handleMove = (event: MouseEvent) => {
      if (!container || !isFinePointer) return;
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        const factor = (i % 2 === 0 ? 1 : -1) * 18;
        gsap.to(el, {
          x: nx * factor,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    if (container && isFinePointer) {
      container.addEventListener("mousemove", handleMove);
    }

    return () => {
      if (container && isFinePointer) {
        container.removeEventListener("mousemove", handleMove);
      }
      ctx.revert();
    };
  }, []);

  const cornerNodes = [
    {
      label: "Quality Gate",
      Icon: ShieldCheck,
      position: "left-6 top-12 lg:left-16 lg:top-20",
      tone: "bg-carton-dark border-carton-300/30 text-white",
    },
    {
      label: "Automation",
      Icon: Box,
      position: "right-6 top-12 lg:right-16 lg:top-20",
      tone: "bg-carton-500/20 border-carton-300/40 text-carton-200",
    },
    {
      label: "API Checks",
      Icon: Braces,
      position: "left-6 bottom-16 lg:left-20 lg:bottom-24",
      tone: "bg-carton-200/15 border-carton-300/30 text-white",
    },
    {
      label: "E2E Flows",
      Icon: MousePointer2,
      position: "right-6 bottom-16 lg:right-20 lg:bottom-24",
      tone: "bg-paper border-paper-border text-carton-900",
    },
  ];

  return (
    <div ref={wrapperRef} className="relative overflow-hidden bg-carton-950 carton-grid-dark">
      {/* Four floating precision depth nodes (matching the Reel's corner framing) */}
      <div className="pointer-events-none hidden md:block" aria-hidden="true">
        {cornerNodes.map((node, index) => {
          const Icon = node.Icon;
          return (
            <div
              key={node.label}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className={`absolute z-10 flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-2xl border shadow-portrait-frame backdrop-blur-sm will-change-transform lg:h-24 lg:w-24 ${node.position} ${node.tone}`}
            >
              <Icon className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.6} />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-80">
                {node.label}
              </span>
            </div>
          );
        })}
      </div>
      {children}
    </div>
  );
}
