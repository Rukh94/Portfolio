"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EDITORIAL_EASE, duration: 0.55 }}>
      {children}
    </MotionConfig>
  );
}
