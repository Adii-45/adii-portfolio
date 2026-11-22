import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 * Validates the payload and logs it. To actually deliver messages, plug in a
 * provider here (e.g. Resend, Postmark, Formspree) using an env var key.
 */
type Payload = {
  name?: string;
  email?: string;
  message?: string;
  types?: string[];
  budget?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 200);
  const email = (body.email ?? "").trim().slice(0, 200);
  const message = (body.message ?? "").trim().slice(0, 5000);
  const types = Array.isArray(body.types) ? body.types.slice(0, 10).map(String) : [];
  const budget = String(body.budget ?? "").slice(0, 50);

  if (!name || !EMAIL_RE.test(email) || message.length < 2) {
    return NextResponse.json({ ok: false, error: "Please add your name, a valid email and a message." }, { status: 422 });
  }

  // TODO: send with your email provider of choice.
  console.log("[contact]", { name, email, types, budget, message });

  return NextResponse.json({ ok: true });
}
