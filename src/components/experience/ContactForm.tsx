"use client";

import { useState, useRef } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from "lucide-react";
import { contactSchema } from "@/lib/validation";
import { siteConfig } from "@/data/site";

type Status = "idle" | "submitting" | "success" | "notice" | "error";

function buildGmailComposeUrl(data: {
  fullName: string;
  email: string;
  company?: string;
  message: string;
}): string {
  const subject = data.company
    ? `Portfolio Inquiry from ${data.fullName} (${data.company})`
    : `Portfolio Inquiry from ${data.fullName}`;
  const body = [
    data.message,
    "",
    "---",
    `From: ${data.fullName}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: siteConfig.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoUrl(data: {
  fullName: string;
  email: string;
  company?: string;
  message: string;
}): string {
  const subject = data.company
    ? `Portfolio Inquiry from ${data.fullName} (${data.company})`
    : `Portfolio Inquiry from ${data.fullName}`;
  const body = [
    data.message,
    "",
    "---",
    `From: ${data.fullName}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const renderedAtRef = useRef<number>(Date.now());
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [gmailUrl, setGmailUrl] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");
    setGmailUrl(null);
    setMailtoUrl(null);

    const parsed = contactSchema.safeParse({
      fullName,
      email,
      company,
      message,
      website,
      renderedAt: renderedAtRef.current,
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setStatus("error");
      setFeedback(firstIssue?.message ?? "Please check the form fields.");
      return;
    }

    const composedGmail = buildGmailComposeUrl(parsed.data);
    const composedMailto = buildMailtoUrl(parsed.data);

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          payload.error ?? "Unable to send your message right now. You can open Gmail directly below."
        );
        setGmailUrl(composedGmail);
        setMailtoUrl(composedMailto);
        return;
      }

      if (payload.delivered) {
        setStatus("success");
        setFeedback(
          payload.message ?? "Thank you—your message has been sent to Farouk."
        );
        setFullName("");
        setEmail("");
        setCompany("");
        setMessage("");
        setWebsite("");
      } else {
        // Automatically launch Gmail compose with Farouk's email prefilled as recipient
        window.open(composedGmail, "_blank", "noopener,noreferrer");
        setGmailUrl(composedGmail);
        setMailtoUrl(composedMailto);
        setStatus("notice");
        setFeedback(
          `Opening Gmail with ${siteConfig.email} prefilled as the recipient and your message ready to send. If a popup blocker prevented the tab from opening, use the button below.`
        );
      }
    } catch {
      window.open(composedGmail, "_blank", "noopener,noreferrer");
      setGmailUrl(composedGmail);
      setMailtoUrl(composedMailto);
      setStatus("notice");
      setFeedback(
        `Opening Gmail with ${siteConfig.email} prefilled. You can also click below to launch Gmail or your default mail app.`
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[1.75rem] border border-paper-border bg-paper p-6 shadow-kraft-sm sm:p-8"
    >
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-carton-700"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-paper-border bg-paper-soft px-4 py-3 text-sm text-carton-900 placeholder:text-carton-400 transition-colors focus:border-carton-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-carton-700"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-paper-border bg-paper-soft px-4 py-3 text-sm text-carton-900 placeholder:text-carton-400 transition-colors focus:border-carton-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="company"
          className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-carton-700"
        >
          Company Name <span className="text-carton-500">(Optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Acme Technologies"
          className="w-full rounded-xl border border-paper-border bg-paper-soft px-4 py-3 text-sm text-carton-900 placeholder:text-carton-400 transition-colors focus:border-carton-600 focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-carton-700"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the QA role, product, or interview timeline..."
          className="w-full resize-y rounded-xl border border-paper-border bg-paper-soft px-4 py-3 text-sm text-carton-900 placeholder:text-carton-400 transition-colors focus:border-carton-600 focus:bg-white focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role={status === "error" ? "alert" : "status"}
          className={`space-y-3 rounded-xl border px-4 py-3 text-sm ${
            status === "error"
              ? "border-carton-700/40 bg-carton-100 text-carton-900"
              : "border-carton-400/50 bg-paper-cream text-carton-900"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {status === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-carton-800" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-carton-700" />
            )}
            <span>{feedback}</span>
          </div>

          {(gmailUrl || mailtoUrl) && (
            <div className="flex flex-wrap gap-2 pl-6">
              {gmailUrl && (
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-carton-950 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-carton-700"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Gmail
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 rounded-full border border-carton-400 bg-white px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-carton-900 transition-colors hover:border-carton-900"
                >
                  Default Mail App
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-carton-950 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-carton-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
