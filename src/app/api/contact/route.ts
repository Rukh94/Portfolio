import { NextRequest, NextResponse } from "next/server";
import { contactSchema, escapeHtml, stripHeaderNewlines } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const ipHeader = req.headers.get("x-forwarded-for");
    const ip = ipHeader ? ipHeader.split(",")[0].trim() : "unknown";
    const rate = checkRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const body: unknown = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid submission.",
        },
        { status: 400 }
      );
    }

    const { fullName, email, company, message, website, renderedAt } = parsed.data;

    // Silent anti-spam trap: honeypot populated or instant bot submission (< 1.5s)
    if (website.length > 0 || (renderedAt && Date.now() - renderedAt < 1500)) {
      return NextResponse.json({
        ok: true,
        delivered: false,
        message: "Thank you for reaching out.",
      });
    }

    const safeName = stripHeaderNewlines(fullName);
    const safeCompany = stripHeaderNewlines(company || "Not specified");
    const safeEmail = stripHeaderNewlines(email);

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey) {
      // Honest response when email credentials are not configured yet
      return NextResponse.json(
        {
          ok: true,
          delivered: false,
          message: `Your message passed validation, but email delivery is not configured on this server yet. Please email ${siteConfig.email} directly.`,
        },
        { status: 202 }
      );
    }

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #3D2818; max-width: 600px;">
        <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
        <p><strong>Company:</strong> ${escapeHtml(safeCompany)}</p>
        <hr style="border: none; border-top: 1px solid #E5DACB; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: safeEmail,
        subject: `Portfolio Inquiry from ${safeName}`,
        html: htmlBody,
        text: `Name: ${safeName}\nEmail: ${safeEmail}\nCompany: ${safeCompany}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery failed. Please contact ${siteConfig.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Thank you—your message has been sent to Farouk Abdulganiyu.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
