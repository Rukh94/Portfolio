import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative z-30 -mt-8 rounded-t-[2rem] border-t border-carton-300/20 bg-carton-950 text-white md:-mt-10 md:rounded-t-[2.75rem]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-carton-300">
              {siteConfig.title}
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {siteConfig.headline}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-carton-300">
              {siteConfig.location} • {siteConfig.availability}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFileName}
                className="inline-flex items-center gap-2 rounded-full bg-carton-500 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
              <Link
                href="/experience#contact"
                className="inline-flex items-center gap-2 rounded-full border border-carton-300/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-carton-950"
              >
                Contact
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-carton-400">
              Pages
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-carton-200 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects#automation"
                  className="inline-flex items-center gap-1.5 text-carton-200 transition-colors hover:text-white"
                >
                  Automation Code Viewer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-carton-400">
              Direct Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-carton-200 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-carton-400" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 text-carton-200 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-carton-400" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-carton-200 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-carton-400" />
                  LinkedIn Profile
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-carton-200 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 shrink-0 text-carton-400" />
                  github.com/Rukh94
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-carton-300/15 pt-8 font-mono text-xs text-carton-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Palette: White &amp; Carton Brown • Built for Quality Engineering</p>
        </div>
      </div>
    </footer>
  );
}
