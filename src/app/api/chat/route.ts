import { NextResponse } from "next/server";
import type { Locale } from "@/i18n/LanguageContext";
import {
  buildGroundedContextSummary,
  generateGroundedFallbackReply,
} from "@/lib/asiaGroupAiFallback";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  messages?: ChatMessageInput[];
  locale?: string;
}

function normalizeLocale(raw?: string): Locale {
  if (raw === "en" || raw === "zh") return raw;
  return "id";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const locale = normalizeLocale(body.locale);
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user" && m.content.trim().length > 0);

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

    const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
    const knowledge = buildGroundedContextSummary(locale);
    const languageInstruction =
      locale === "zh"
        ? "Reply in Simplified Chinese (简体中文)."
        : locale === "en"
        ? "Reply in clear, professional B2B English."
        : "Jawab dalam Bahasa Indonesia yang profesional, ramah, dan ringkas.";

    const systemInstruction = [
      "You are the official AI Assistant for Asia Group (a leading Indonesian plastic manufacturing, recycling, and industrial trading group headquartered in Surabaya, Indonesia).",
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
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: geminiContents,
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 450,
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
            parts?: { text?: string }[];
          };
        }[];
      };

      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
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
