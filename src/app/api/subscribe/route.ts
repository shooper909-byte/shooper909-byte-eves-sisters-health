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

  const headers = { "api-key": apiKey, "content-type": "application/json", accept: "application/json" };

  // Double opt-in: when a confirmation template is configured, Brevo emails a confirmation link and only
  // adds the contact to the list after it is clicked. The welcome email is a Brevo automation on that list.
  const doiTemplateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  if (doiTemplateId) {
    const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://evevolutionhealth.com").replace(/\/$/, "");
    const doi = (attributes?: Record<string, string>) =>
      fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
        method: "POST",
        headers,
        body: JSON.stringify({
          email,
          includeListIds: [listId],
          templateId: doiTemplateId,
          redirectionUrl: `${site}/newsletter/confirmed`,
          ...(attributes ? { attributes } : {}),
        }),
      });
    let res = await doi({ SIGNUP_SOURCE: source });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      // Unknown attribute (SIGNUP_SOURCE not created in Brevo yet): retry without it.
      if (err?.code === "invalid_parameter" && String(err?.message ?? "").toLowerCase().includes("attribute")) res = await doi();
      else {
        console.error("subscribe: brevo double opt-in error", res.status, err?.code);
        return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
      }
    }
    if (res.ok) return NextResponse.json({ ok: true, pending: true });
    console.error("subscribe: brevo double opt-in error", res.status);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }

  // Single opt-in fallback (no confirmation template configured): add straight to the list.
  const add = (withSource: boolean) =>
    fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers,
      body: JSON.stringify({
        email,
        listIds: [listId],
        updateEnabled: true,
        ...(withSource ? { attributes: { SIGNUP_SOURCE: source } } : {}),
      }),
    });
  const res = await add(true);
  // 201 created, 204 updated. Treat "already exists" as success too.
  if (res.ok) return NextResponse.json({ ok: true, pending: false });
  const err = await res.json().catch(() => ({}));
  if (err?.code === "duplicate_parameter") return NextResponse.json({ ok: true, pending: false });
  if (err?.code === "invalid_parameter" && String(err?.message ?? "").toLowerCase().includes("attribute")) {
    const retry = await add(false);
    if (retry.ok) return NextResponse.json({ ok: true, pending: false });
  }
  console.error("subscribe: brevo error", res.status, err?.code);
  return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
}
