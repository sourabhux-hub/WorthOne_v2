import { NextResponse } from "next/server";
import { earlyAccessSchema } from "@/lib/validation";
import { addSubscriber } from "@/lib/subscribers";
import { sendWelcomeEmail } from "@/lib/email";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limit = rateLimit(`early-access:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = earlyAccessSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const result = await addSubscriber(parsed.data);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "We couldn't record that just now. Please try again." },
      { status: 500 },
    );
  }

  // Fire the confirmation email (best effort — never block the signup on it).
  await sendWelcomeEmail(parsed.data.email);

  return NextResponse.json({
    ok: true,
    message: "You're on the list. We'll be in touch soon.",
  });
}
