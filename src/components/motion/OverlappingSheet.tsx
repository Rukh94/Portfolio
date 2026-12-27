"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE } from "./MotionProvider";

interface OverlappingSheetProps {
  children: ReactNode;
  variant: "light" | "cream" | "dark";
  className?: string;
  id?: string;
}

/**
 * Signature Instagram Reel transition:
 * A rounded-top editorial sheet that physically lifts over the previous band.
 */
export function OverlappingSheet({ children, variant, className, id }: OverlappingSheetProps) {
  const surface =
    variant === "dark"
      ? "bg-carton-950 text-white border-t border-carton-300/20"
      : variant === "cream"
        ? "bg-paper-cream text-carton-900 border-t border-carton-200"
        : "bg-paper text-carton-900 border-t border-paper-border";

  return (
    <motion.section
      id={id}
      initial={{ y: 36 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={cn(
        "relative z-20 -mt-8 rounded-t-[2rem] shadow-[0_-20px_50px_-24px_rgba(30,20,13,0.32)] md:-mt-10 md:rounded-t-[2.75rem]",
        surface,
        className
      )}
    >
      {children}
    </motion.section>
  );
}
