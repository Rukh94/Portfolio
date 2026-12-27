"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/motion/MotionProvider";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle Reel-inspired scroll depth: display text lifts slower, portrait glides smoothly
  const headlineY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-carton-950 px-4 pb-10 pt-20 text-white bg-corrugated-dark sm:px-6 md:pb-12 lg:px-8 lg:pt-24"
    >
      {/* Subtle architectural corner markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto flex w-full max-w-[1440px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-carton-300/80 sm:text-xs"
      >
        <span>QA Engineer • QA Lead • Automation</span>
        <span className="hidden sm:inline">{siteConfig.yearsExperience} Years • {siteConfig.experienceSpan}</span>
      </div>

      {/* Monolithic Display Centerpiece with Crisp Framed Studio Portrait */}
      <div className="relative mx-auto my-5 flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center lg:my-4">
        <motion.div
          style={{ y: headlineY }}
          className="relative z-0 w-full select-none text-center will-change-transform"
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="font-display text-[clamp(3rem,10.5vw,9rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-white"
            >
              FAROUK
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-display text-[clamp(2.25rem,8vw,6.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-carton-300"
            >
              ABDULGANIYU
            </motion.h1>
          </div>
        </motion.div>

        {/* Sculpted White Studio Portrait Arch Plate positioned cleanly below name */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="relative z-10 mt-5 w-[190px] will-change-transform sm:mt-6 sm:w-[215px] lg:mt-5 lg:w-[230px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
          >
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] border-[4px] border-carton-300 bg-white shadow-portrait-frame">
              <div className="relative aspect-[4/4.2] w-full bg-white">
                <Image
                  src={siteConfig.portraitPath}
                  alt="Farouk Abdulganiyu — Senior QA Engineer and QA Lead"
                  fill
                  priority
                  sizes="(max-width: 640px) 190px, (max-width: 1024px) 215px, 230px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Crisp carton label pill lifted cleanly above portrait border */}
            <div className="relative z-20 mx-auto -mt-3.5 flex w-fit items-center gap-2 rounded-full border border-carton-300/60 bg-carton-950 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-carton-200 shadow-kraft">
              <span className="h-2 w-2 rounded-full bg-carton-400" aria-hidden="true" />
              Available • Remote
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Split Bar matching Reel Hero Footer: Bio Left + Pill CTAs Right */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
        className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 border-t border-carton-300/20 pt-5 lg:flex-row lg:items-end"
      >
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-carton-300">
            {siteConfig.headline}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-carton-100/90 sm:text-base">
            6+ years delivering quality across AI supply chain, FinTech, HealthTech, e-pharmacy,
            and SaaS products—combining Playwright, Cypress, API, performance testing, and
            hands-on QA leadership.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {siteConfig.specializations.map((item) => (
              <span
                key={item}
                className="rounded-full border border-carton-300/25 bg-carton-dark px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-carton-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
          >
            Explore Projects
            <ArrowDownRight className="h-4 w-4" />
          </Link>
          <a
            href={siteConfig.cvPath}
            download={siteConfig.cvFileName}
            className="inline-flex items-center gap-2 rounded-full bg-carton-500 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
          <Link
            href="/experience#contact"
            className="inline-flex items-center gap-2 rounded-full border border-carton-300/45 bg-transparent px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white hover:text-carton-950"
          >
            <Mail className="h-4 w-4" />
            Contact
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
