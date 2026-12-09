import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const ALLOWED_DIVISIONS = new Set([
  "Plastic Manufacture",
  "Recycling",
  "Trading",
] as const);

type AllowedDivision = "Plastic Manufacture" | "Recycling" | "Trading";

const INQUIRY_RATE_LIMIT = 8;
const INQUIRY_RATE_WINDOW_MS = 60_000;
const UPSTREAM_TIMEOUT_MS = 10_000;

function readBoundedString(
  raw: unknown,
  maxLen: number
): { value: string; valid: boolean } {
  if (raw === undefined || raw === null) return { value: "", valid: true };
  if (typeof raw !== "string") return { value: "", valid: false };
  const trimmed = raw.trim();
  if (trimmed.length > maxLen) return { value: "", valid: false };
  return { value: trimmed, valid: true };
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

function parseAllowedDivision(raw: unknown): AllowedDivision | null {
  if (raw === undefined || raw === null || raw === "") {
    return "Plastic Manufacture";
  }
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (ALLOWED_DIVISIONS.has(trimmed as AllowedDivision)) {
    return trimmed as AllowedDivision;
  }
  return null;
}

export async function POST(request: Request) {
  const rate = checkRateLimit(
    "api:inquiry",
    getClientIp(request),
    INQUIRY_RATE_LIMIT,
    INQUIRY_RATE_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many inquiry requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  try {
    const rawBody: unknown = await request.json();
    if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }
    const body = rawBody as Record<string, unknown>;

    const nameRes = readBoundedString(body.name, 120);
    const companyRes = readBoundedString(body.company, 160);
    const contactRes = readBoundedString(body.contactInfo, 160);
    const messageRes = readBoundedString(body.message, 3000);
    const productRes = readBoundedString(body.productInterest, 240);
    const localeRes = readBoundedString(body.locale, 10);
    const division = parseAllowedDivision(body.division);

    if (
      !nameRes.valid ||
      !companyRes.valid ||
      !contactRes.valid ||
      !messageRes.valid ||
      !productRes.valid ||
      !localeRes.valid ||
      !division
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid or overly long inquiry field value." },
        { status: 400 }
      );
    }

    const name = nameRes.value;
    const company = companyRes.value;
    const contactInfo = contactRes.value;
    const message = messageRes.value;
    const productInterest = productRes.value;
    const locale =
      localeRes.value === "en" || localeRes.value === "zh"
        ? localeRes.value
        : "id";

    if (!name || !company || !contactInfo || !message) {
      return NextResponse.json(
        { ok: false, error: "Missing required inquiry fields." },
        { status: 400 }
      );
    }

    const referenceId = `AG-${Date.now().toString(36).toUpperCase()}`;
    const subject = sanitizeHeaderValue(
      `[Inquiry ${division}] ${company} - ${name}${
        productInterest ? ` (${productInterest})` : ""
      }`
    );

    const textBody = [
      `Reference: ${referenceId}`,
      `Name: ${name}`,
      `Company: ${company}`,
      `Contact: ${contactInfo}`,
      `Division: ${division}`,
      productInterest ? `Product Interest: ${productInterest}` : null,
      "",
      "Message:",
      message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendFrom =
        process.env.RESEND_FROM_EMAIL ?? "Asia Group Web <onboarding@resend.dev>";
      const resendTo =
        process.env.INQUIRY_TO_EMAIL ?? SITE_CONFIG.officialEmail;

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          subject,
          text: textBody,
        }),
      });

      if (!emailRes.ok) {
        const errText = await emailRes.text();
        console.error("[/api/inquiry] Resend error:", emailRes.status, errText);
        return NextResponse.json(
          {
            ok: false,
            error: "Failed to deliver inquiry via email service.",
            referenceId,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "email",
        delivered: true,
        referenceId,
      });
    }

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          referenceId,
          name,
          company,
          contactInfo,
          division,
          productInterest,
          message,
          locale,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        const errText = await webhookRes.text().catch(() => "");
        console.error(
          "[/api/inquiry] Webhook error:",
          webhookRes.status,
          errText
        );
        return NextResponse.json(
          {
            ok: false,
            error: "Failed to deliver inquiry via webhook.",
            referenceId,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "webhook",
        delivered: true,
        referenceId,
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "simulation",
      delivered: false,
      referenceId,
    });
  } catch (err) {
    console.error("[/api/inquiry] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
