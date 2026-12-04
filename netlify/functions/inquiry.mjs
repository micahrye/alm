// Netlify Functions 2.0 entry point for the consultation form.
// Set LEAD_WEBHOOK_URL, TURNSTILE_SECRET and NEXT_PUBLIC_TURNSTILE_SITE_KEY in
// Netlify > Site settings > Environment variables.
import { onRequest, onRequestPost } from "../../lib/inquiry-handler.mjs";

export default async (request) => {
  const env = {
    LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL,
    TURNSTILE_SECRET: process.env.TURNSTILE_SECRET,
    CONTEXT: process.env.CONTEXT,
    ALLOW_PREVIEW_LEADS: process.env.ALLOW_PREVIEW_LEADS,
  };

  if (request.method !== "POST") return onRequest();
  return onRequestPost({ request, env });
};

export const config = { path: "/api/inquiry" };
