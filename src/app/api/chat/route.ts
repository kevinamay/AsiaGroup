import { NextResponse } from "next/server";
import type { Locale } from "@/i18n/LanguageContext";
import {
  buildGroundedContextSummary,
  generateGroundedFallbackReply,
} from "@/lib/asiaGroupAiFallback";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1500;
const CHAT_RATE_LIMIT = 20;
const CHAT_RATE_WINDOW_MS = 60_000;
const GEMINI_TIMEOUT_MS = 12_000;

function normalizeLocale(raw: unknown): Locale {
  if (raw === "en" || raw === "zh") return raw;
  return "id";
}

function sanitizeMessages(raw: unknown): ChatMessageInput[] {
  if (!Array.isArray(raw)) return [];
  const valid: ChatMessageInput[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Record<string, unknown>;
    if (candidate.role !== "user" && candidate.role !== "assistant") continue;
    if (typeof candidate.content !== "string") continue;
    const trimmed = candidate.content.trim();
    if (!trimmed) continue;
    valid.push({
      role: candidate.role,
      content: trimmed.slice(0, MAX_MESSAGE_LENGTH),
    });
  }
  return valid.slice(-MAX_HISTORY_MESSAGES);
}

function isAllowedOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) return true;
  try {
    const originUrl = new URL(originHeader);
    const hostHeader = (
      request.headers.get("x-forwarded-host") ??
      request.headers.get("host") ??
      ""
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    if (!hostHeader) return true;
    return originUrl.host.toLowerCase() === hostHeader;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const rate = checkRateLimit(
    "api:chat",
    getClientIp(request),
    CHAT_RATE_LIMIT,
    CHAT_RATE_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many chat requests. Please try again shortly." },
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
        { ok: false, error: "Invalid chat request payload." },
        { status: 400 }
      );
    }
    const body = rawBody as Record<string, unknown>;
    const locale = normalizeLocale(body.locale);

    // Reject an oversized latest user message explicitly before sanitizing
    if (Array.isArray(body.messages)) {
      const latestRawUser = [...body.messages]
        .reverse()
        .find(
          (m) =>
            m &&
            typeof m === "object" &&
            (m as Record<string, unknown>).role === "user"
        ) as Record<string, unknown> | undefined;
      if (
        latestRawUser &&
        typeof latestRawUser.content === "string" &&
        latestRawUser.content.trim().length > MAX_MESSAGE_LENGTH
      ) {
        return NextResponse.json(
          {
            ok: false,
            error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.`,
          },
          { status: 400 }
        );
      }
    }

    const messages = sanitizeMessages(body.messages);
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    if (!lastUserMessage) {
      return NextResponse.json(
        { ok: false, error: "Empty user message." },
        { status: 400 }
      );
    }

    const fallback = generateGroundedFallbackReply(
      lastUserMessage.content,
      locale
    );

    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
      return NextResponse.json({
        ok: true,
        ...fallback,
      });
    }

    const model = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
    const knowledge = buildGroundedContextSummary(locale);
    const languageInstruction =
      locale === "zh"
        ? "Reply in Simplified Chinese (简体中文)."
        : locale === "en"
        ? "Reply in clear, professional B2B English."
        : "Jawab dalam Bahasa Indonesia yang profesional, ramah, dan ringkas.";

    const systemInstruction = [
      "You are Cia, the official AI Assistant for Asia Group (a leading Indonesian plastic manufacturing, recycling, and industrial trading group headquartered in Surabaya, Indonesia). Introduce yourself as Cia when greeted or asked your name.",
      languageInstruction,
      "Answer strictly using the verified Asia Group facts below. Never invent prices, unverified phone numbers, or certificates not listed below.",
      "Keep replies concise (under 140 words), structured with short bullet points when listing items, and suggest contacting Sales via /hubungi-kami for exact quotations or MOQ.",
      "",
      "VERIFIED ASIA GROUP KNOWLEDGE BASE:",
      knowledge,
    ].join("\n");

    const geminiContents = messages.slice(-8).map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiApiKey,
          },
          signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: geminiContents,
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!apiRes.ok) {
        return NextResponse.json({
          ok: true,
          ...fallback,
        });
      }

      const data = (await apiRes.json()) as {
        candidates?: {
          content?: {
            parts?: { text?: string; thought?: boolean }[];
          };
        }[];
      };

      const aiText = data.candidates?.[0]?.content?.parts
        ?.filter((part) => !part.thought && typeof part.text === "string")
        .map((part) => part.text)
        .join("")
        .trim();
      if (!aiText) {
        return NextResponse.json({
          ok: true,
          ...fallback,
        });
      }

      return NextResponse.json({
        ok: true,
        reply: aiText,
        links: fallback.links,
        suggestions: fallback.suggestions,
        mode: "gemini",
      });
    } catch {
      return NextResponse.json({
        ok: true,
        ...fallback,
      });
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid chat request." },
      { status: 400 }
    );
  }
}
