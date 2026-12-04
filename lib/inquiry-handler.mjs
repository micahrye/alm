// Shared consultation form handler for the Netlify function at /api/inquiry.
//
// Environment variables (Netlify > Site settings > Environment variables):
//   LEAD_WEBHOOK_URL       required. Zapier Catch Hook URL. The Zap creates the
//                          Jobber request and sends the office notification.
//   TURNSTILE_SECRET       optional. If set, a Turnstile token is required.
//   ALLOW_PREVIEW_LEADS    optional. Set to "true" only for an intentional
//                          preview test. Never set this on deploy previews.
//
// The handler never reports success unless the webhook accepted the lead, and
// it refuses to deliver leads outside the production context.

const REQUIRED = ["first_name", "last_name", "email", "phone", "property_address"];
const FIELDS = REQUIRED.concat([
  "property_type",
  "investment_range",
  "ideal_start",
  "referral_source",
  "message",
]);
const MAX = { message: 4000, default: 300 };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function bad(msg, status = 400) {
  return json({ ok: false, error: msg }, status);
}

export async function onRequestPost({ request, env }) {
  let fd;
  try {
    fd = await request.formData();
  } catch {
    return bad("Invalid form data");
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so
  // bots move on without creating a lead.
  if ((fd.get("company_website") || "").toString().trim()) {
    return json({ ok: true });
  }

  const lead = {};
  for (const k of FIELDS) {
    const v = (fd.get(k) || "").toString().trim();
    if (v.length > (MAX[k] || MAX.default)) return bad(`Field too long: ${k}`);
    lead[k] = v;
  }
  for (const k of REQUIRED) if (!lead[k]) return bad(`Missing field: ${k}`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return bad("Invalid email");
  if (lead.phone.replace(/\D/g, "").length < 10) return bad("Invalid phone");
  lead.interests = fd.getAll("interests").map(String).slice(0, 20).join(", ");

  if (env.TURNSTILE_SECRET) {
    const token = (fd.get("cf-turnstile-response") || "").toString();
    const remoteip =
      request.headers.get("x-nf-client-connection-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip,
      }),
    });
    const j = await r.json().catch(() => ({}));
    if (!j.success) return bad("Spam check failed", 403);
  }

  // Deploy previews and branch deploys must never create Jobber records.
  const context = env.CONTEXT || process.env.CONTEXT;
  if (context && context !== "production" && env.ALLOW_PREVIEW_LEADS !== "true") {
    return json({
      ok: true,
      preview: true,
      message: "Preview mode: this request was validated but not delivered.",
    });
  }

  if (!env.LEAD_WEBHOOK_URL) return bad("Form is not connected yet", 503);

  lead.source_page = request.headers.get("referer") || "";
  lead.submitted_at = new Date().toISOString();

  const res = await fetch(env.LEAD_WEBHOOK_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);

  if (!res || !res.ok) return bad("Could not deliver the request", 502);
  return json({ ok: true });
}

export async function onRequest() {
  return bad("Method not allowed", 405);
}
