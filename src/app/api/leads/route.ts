import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(254),
  phone: z.string().trim().min(7).max(40),
  interest: z.string().trim().min(2).max(120),
  message: z.string().trim().max(2000).optional().default(""),
  privacyConsent: z.literal("yes"),
  marketingConsent: z.enum(["yes", "no"]).default("no"),
  website: z.string().max(200).optional().default(""),
});

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 6;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) return NextResponse.json({ error: "Solicitud demasiado grande." }, { status: 413 });

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = attempts.get(forwardedFor);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: "Has enviado varias solicitudes. Inténtalo más tarde." }, { status: 429 });
  }
  attempts.set(forwardedFor, current && current.resetAt > now ? { count: current.count + 1, resetAt: current.resetAt } : { count: 1, resetAt: now + WINDOW_MS });

  let raw: Record<string, unknown>;
  try {
    const form = await request.formData();
    raw = Object.fromEntries(form.entries());
    raw.marketingConsent = form.get("marketingConsent") === "yes" ? "yes" : "no";
  } catch {
    return NextResponse.json({ error: "No se pudo leer la solicitud." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Revisa los campos obligatorios y el consentimiento de privacidad." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const submittedAt = new Date().toISOString();
  const lead = {
    ...parsed.data,
    submittedAt,
    privacyPolicyVersion: "2026-12-15",
    marketingConsentAt: parsed.data.marketingConsent === "yes" ? submittedAt : null,
    source: "koratex-website",
  };

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    if (process.env.NODE_ENV === "development") return NextResponse.json({ ok: true, demo: true });
    return NextResponse.json({ error: "El canal de recepción de solicitudes aún no está configurado." }, { status: 503 });
  }

  try {
    await put(`leads/${submittedAt.slice(0, 10)}/${crypto.randomUUID()}.json`, JSON.stringify(lead), {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json; charset=utf-8",
      cacheControlMaxAge: 0,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No pudimos guardar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp." }, { status: 502 });
  }
}
