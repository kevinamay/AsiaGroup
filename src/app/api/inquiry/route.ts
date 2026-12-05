import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";

interface InquiryPayload {
  name?: string;
  company?: string;
  contactInfo?: string;
  division?: string;
  message?: string;
  productInterest?: string;
  locale?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = (body.name ?? "").trim();
    const company = (body.company ?? "").trim();
    const contactInfo = (body.contactInfo ?? "").trim();
    const division = (body.division ?? "Plastic Manufacture").trim();
    const message = (body.message ?? "").trim();
    const productInterest = (body.productInterest ?? "").trim();

    if (!name || !company || !contactInfo || !message) {
      return NextResponse.json(
        { ok: false, error: "Missing required inquiry fields." },
        { status: 400 }
      );
    }

    const referenceId = `AG-${Date.now().toString(36).toUpperCase()}`;
    const subject = `[Inquiry ${division}] ${company} - ${name}${
      productInterest ? ` (${productInterest})` : ""
    }`;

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
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          subject,
          text: textBody,
        }),
      });

      if (!emailRes.ok) {
        const errText = await emailRes.text();
        console.error("[/api/inquiry] Resend error:", errText);
        return NextResponse.json({
          ok: true,
          mode: "fallback",
          referenceId,
        });
      }

      return NextResponse.json({
        ok: true,
        mode: "email",
        referenceId,
      });
    }

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          name,
          company,
          contactInfo,
          division,
          productInterest,
          message,
          locale: body.locale ?? "id",
          submittedAt: new Date().toISOString(),
        }),
      });

      return NextResponse.json({
        ok: true,
        mode: "webhook",
        referenceId,
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "simulation",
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
