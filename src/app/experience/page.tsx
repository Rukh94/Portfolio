import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  CheckSquare,
  Code2,
  Download,
  Gauge,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import { OverlappingSheet } from "@/components/motion/OverlappingSheet";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ContactForm } from "@/components/experience/ContactForm";
import {
  educationList,
  keyAchievements,
  leadershipPillars,
  skillCategories,
  type SkillCategory,
} from "@/data/experience";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience, Skills & Contact",
  description:
    "Verified 6+ year career timeline, QA leadership achievements, technical competencies across automation/API/performance/AI QA, education, and direct contact form.",
};

const iconMap: Record<SkillCategory["iconName"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  bot: Bot,
  gauge: Gauge,
  shield: ShieldCheck,
  workflow: Workflow,
  checkSquare: CheckSquare,
  sparkles: Sparkles,
  users: Users,
  wrench: Wrench,
};

export default function ExperiencePage() {
  return (
    <>
      {/* Dark-Carton Hero Header */}
      <section className="relative overflow-hidden bg-carton-950 px-6 pb-20 pt-32 text-white bg-corrugated-dark lg:px-8 lg:pb-24 lg:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-carton-300">
              Page 03 • {siteConfig.experienceSpan}
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Experience &amp;
              <br />
              <span className="text-carton-300">Expertise</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-carton-200">
              {siteConfig.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-carton-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-carton-300/25 bg-carton-dark px-3.5 py-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 text-carton-400" />
                {siteConfig.location}
              </span>
              <span className="rounded-full border border-carton-300/25 bg-carton-dark px-3.5 py-1.5 font-mono">
                {siteConfig.availability}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFileName}
                className="inline-flex items-center gap-2 rounded-full bg-carton-500 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-carton-300/45 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-carton-950"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
            </div>
          </div>

          <div className="mx-auto w-[230px] sm:w-[270px] lg:ml-auto lg:mr-0">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] border-[5px] border-carton-300 bg-white shadow-portrait-frame">
              <div className="relative aspect-[4/4.35] w-full bg-white">
                <Image
                  src={siteConfig.portraitPath}
                  alt="Farouk Abdulganiyu portrait"
                  fill
                  sizes="(max-width: 1024px) 270px, 270px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* White Rounded-Top Sheet: Achievements & Interactive Career Timeline */}
      <OverlappingSheet variant="light" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Verified Key Achievements */}
          <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {keyAchievements.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-paper-border bg-paper-soft p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-carton-600">
                  {item.source}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-carton-900 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-carton-800">{item.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-carton-700">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-paper-border pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-carton-600">
                Career Timeline • 6 Verified Roles
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-5xl">
                Employment History
              </h2>
            </div>
            <p className="font-mono text-xs text-carton-600">
              Click any role to expand responsibilities &amp; tools
            </p>
          </div>

          <ExperienceTimeline />
        </div>
      </OverlappingSheet>

      {/* Cream Rounded-Top Sheet: Technical Skills (Zero % Bars) & Leadership */}
      <OverlappingSheet variant="cream" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Leadership & Strategy */}
          <div className="mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-carton-700">
              Leadership &amp; Quality Governance
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-5xl">
              How I Lead Quality
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {leadershipPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-carton-200 bg-white p-6"
                >
                  <span className="font-mono text-xs font-semibold text-carton-600">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-carton-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-carton-700">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Categorized Technical Skills Matrix */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-carton-700">
              Verified Technical Competencies
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-5xl">
              Technical Skills
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((group) => {
                const Icon = iconMap[group.iconName];
                return (
                  <div
                    key={group.index}
                    className="flex flex-col justify-between rounded-2xl border border-carton-200 bg-white p-6 transition-shadow hover:shadow-kraft-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-carton-100 text-carton-800">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-carton-500">{group.index}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-carton-900">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-carton-700">
                        {group.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-carton-200 bg-paper-soft px-3 py-1 font-mono text-[11px] text-carton-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="mt-20">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-carton-700">
              Academic &amp; Training Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-4xl">
              Education &amp; Certifications
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {educationList.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex items-start gap-4 rounded-2xl border border-carton-200 bg-white p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-carton-950 text-carton-200">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-carton-600">
                      {edu.year}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-carton-900">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-carton-700">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </OverlappingSheet>

      {/* White Rounded-Top Sheet: Contact Section */}
      <OverlappingSheet variant="light" id="contact" className="pb-28 pt-20 lg:pb-36 lg:pt-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-600">
                Let&apos;s Work Together
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-carton-900 sm:text-5xl">
                Contact
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-carton-700 sm:text-base">
                Open to Senior QA Engineer, QA Automation Engineer, QA Lead, and remote consulting
                opportunities across US Eastern and UK working hours.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-between rounded-2xl border border-paper-border bg-paper-soft p-4 transition-colors hover:border-carton-400"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-carton-900">
                    <Mail className="h-4 w-4 text-carton-600" />
                    <span className="break-all">{siteConfig.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-carton-600" />
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-paper-border bg-paper-soft p-4 transition-colors hover:border-carton-400"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-carton-900">
                    <Phone className="h-4 w-4 text-carton-600" />
                    {siteConfig.phone}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-carton-600" />
                </a>

                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-paper-border bg-paper-soft p-4 transition-colors hover:border-carton-400"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-carton-900">
                    <Linkedin className="h-4 w-4 text-carton-600" />
                    linkedin.com/in/farganiyu01
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-carton-600" />
                </a>

                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-paper-border bg-paper-soft p-4 transition-colors hover:border-carton-400"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-carton-900">
                    <Github className="h-4 w-4 text-carton-600" />
                    github.com/Rukh94
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-carton-600" />
                </a>
              </div>

              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFileName}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-carton-500 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
              >
                <Download className="h-4 w-4" />
                Download CV (PDF)
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </OverlappingSheet>
    </>
  );
}
