import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const source = typeof body.source === "string" ? body.source.slice(0, 80) : "site";

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !listId) {
    console.error("subscribe: BREVO_API_KEY or BREVO_LIST_ID not set");
    return NextResponse.json({ error: "Signups are temporarily unavailable. Please try again soon." }, { status: 503 });
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true, attributes: { SIGNUP_SOURCE: source } }),
  });

  // 201 created, 204 updated. Treat "already exists" as success too.
  if (res.ok) return NextResponse.json({ ok: true });
  const err = await res.json().catch(() => ({}));
  if (err?.code === "duplicate_parameter") return NextResponse.json({ ok: true });
  // Unknown attribute (SIGNUP_SOURCE not created in Brevo yet): retry without it.
  if (err?.code === "invalid_parameter" && String(err?.message ?? "").includes("attribute")) {
    const retry = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    });
    if (retry.ok) return NextResponse.json({ ok: true });
  }
  console.error("subscribe: brevo error", res.status, err?.code);
  return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
}
