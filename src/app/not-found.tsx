import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center bg-carton-950 px-6 text-center text-white">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-carton-300">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-carton-200">
        This portfolio has three primary pages: Home, Projects, and Experience.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-carton-500 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carton-950 transition-colors hover:bg-carton-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </section>
  );
}
