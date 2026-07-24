import { NextResponse } from "next/server";
import { inviteSchema } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { addSubscriber } from "@/lib/subscribers";
import { sendWelcomeEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limit = rateLimit(`invite:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = inviteSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  // Any non-empty invite code is accepted (schema already enforces presence).
  // Capture the email and send the confirmation (both best effort).
  await addSubscriber({ email: parsed.data.email, firm: "" });
  await sendWelcomeEmail(parsed.data.email);

  return NextResponse.json({
    ok: true,
    message: "Welcome. We'll be in touch within the day.",
  });
}
