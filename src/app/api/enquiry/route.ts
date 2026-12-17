import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/site";

interface EnquiryPayload {
  fullName?: unknown;
  role?: unknown;
  organisationName?: unknown;
  facilityType?: unknown;
  city?: unknown;
  phone?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

// Lightweight in-memory rate limiting per IP for spam protection
const ipRequestLog = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequestLog.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequestLog.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function sanitizeString(value: unknown, maxLength = 300): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many requests received. Please wait a few minutes or call +91 90043 52117 directly.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as EnquiryPayload;

    // Honeypot check: silently succeed without forwarding if bot filled hidden field
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim()) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your consultation request has been received.",
      });
    }

    const fullName = sanitizeString(body.fullName, 120);
    const role = sanitizeString(body.role, 120);
    const organisationName = sanitizeString(body.organisationName, 180);
    const facilityType = sanitizeString(body.facilityType, 120);
    const city = sanitizeString(body.city, 120);
    const phone = sanitizeString(body.phone, 30);
    const email = sanitizeString(body.email, 160);
    const service = sanitizeString(body.service, 160);
    const message = sanitizeString(body.message, 1500);

    if (fullName.length < 2 || organisationName.length < 2 || city.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please provide your name, hospital or organisation name, and city.",
        },
        { status: 400 }
      );
    }

    if (!/^[+\d\s()-]{8,24}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const emailSubject = `New Hospital Consultation Enquiry – ${organisationName} (${city})`;
    const emailText = [
      `New Consultation Request via ELLITE Consultancy Website`,
      `----------------------------------------------------`,
      `Name: ${fullName}`,
      `Designation: ${role || "Not specified"}`,
      `Organisation: ${organisationName}`,
      `Facility Type: ${facilityType || "Not specified"}`,
      `City / State: ${city}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Primary Service: ${service || "Not specified"}`,
      `Message: ${message || "No additional brief provided."}`,
    ].join("\n");

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    const recipientEmail =
      process.env.ENQUIRY_TO_EMAIL || SITE_CONFIG.contact.email;
    const fromEmail =
      process.env.ENQUIRY_FROM_EMAIL || "noreply@elliteconsultancy.com";

    let delivered = false;

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: emailSubject,
          text: emailText,
        }),
      });
      delivered = resendRes.ok;
    } else if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          role,
          organisationName,
          facilityType,
          city,
          phone,
          email,
          service,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
      delivered = webhookRes.ok;
    } else {
      // Development / pre-SMTP mode: log structured payload on server without failing the UX
      console.info("[ELLITE Enquiry Received]", {
        fullName,
        organisationName,
        city,
        service,
        deliveredMode: "server-log-only (configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL for email delivery)",
      });
      delivered = true;
    }

    if (!delivered) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to dispatch email notification right now. Please contact Dr Aejaz Khan on +91 90043 52117 or via WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${fullName}. Your consultation enquiry for ${organisationName} has been logged. Our team will respond within one business day.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid enquiry payload." },
      { status: 400 }
    );
  }
}
