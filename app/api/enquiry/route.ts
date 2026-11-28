import { NextRequest, NextResponse } from "next/server";

const services = new Set([
  "Ship agency",
  "Ship recycling support",
  "Marine spares",
  "Ship chandling",
  "Cargo or tank services",
  "Other maritime support",
]);

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "R V Maritime <rvm@rvmaritime.com>";

  if (!apiKey) {
    return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 415 });
  }

  const rawBody = await request.text();
  if (rawBody.length > 8000) {
    return NextResponse.json({ error: "Enquiry is too long." }, { status: 413 });
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const service = typeof data.service === "string" ? data.service.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (
    !name || name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    !services.has(service) ||
    !message || message.length > 5000
  ) {
    return NextResponse.json({ error: "Please check your enquiry details." }, { status: 400 });
  }

  const body = [
    "New website enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Service required: ${service}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "RVMaritimeWebsite/1.0 (contact form)",
      },
      body: JSON.stringify({
        from,
        to: ["rvm@rvmaritime.com"],
        reply_to: email,
        subject: `Website enquiry: ${service}`,
        text: body,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Resend rejected an enquiry:", response.status);
      return NextResponse.json({ error: "Could not send enquiry." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send enquiry." }, { status: 502 });
  }
}
