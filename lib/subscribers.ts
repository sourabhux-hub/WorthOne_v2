import { promises as fs } from "fs";
import path from "path";
import type { EarlyAccessInput } from "./validation";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "early-access.jsonl");

type AddResult =
  | { ok: true; via: "resend" | "file" | "log" }
  | { ok: false; error: string };

/**
 * Persist an early-access signup.
 * - If RESEND_API_KEY + RESEND_AUDIENCE_ID are set → add the contact to a
 *   Resend audience. This is the only durable store; configure it in
 *   production.
 * - Otherwise → append to .data/early-access.jsonl (local dev).
 * - If that write fails because the filesystem is read-only — every serverless
 *   host (Vercel, Netlify, Lambda) mounts the bundle read-only outside /tmp —
 *   fall back to a structured console line so the signup is still recoverable
 *   from the platform's runtime logs instead of 500-ing at the visitor.
 */
export async function addSubscriber(
  input: EarlyAccessInput,
): Promise<AddResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (apiKey && audienceId) {
    try {
      // Imported lazily so the dev/file path has no dependency on Resend.
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);
      const { error } = await resend.contacts.create({
        audienceId,
        email: input.email,
        unsubscribed: false,
        // Firm name is stashed in first_name so it survives without a custom field.
        firstName: input.firm || undefined,
      });
      if (error) return { ok: false, error: error.message };
      return { ok: true, via: "resend" };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Resend request failed";
      return { ok: false, error: message };
    }
  }

  // Dev fallback — append newline-delimited JSON.
  const record = JSON.stringify({
    email: input.email,
    firm: input.firm || null,
    at: new Date().toISOString(),
  });

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(DATA_FILE, record + "\n", "utf8");
    // eslint-disable-next-line no-console
    console.log(`[early-access] captured ${input.email}${input.firm ? ` (${input.firm})` : ""}`);
    return { ok: true, via: "file" };
  } catch (err) {
    // Read-only filesystem (serverless) — don't fail the visitor's submission
    // over a store that was only ever meant for local development.
    const message = err instanceof Error ? err.message : "Failed to store signup";
    // eslint-disable-next-line no-console
    console.warn(
      `[early-access] file store unavailable (${message}) — set RESEND_API_KEY and ` +
        `RESEND_AUDIENCE_ID for durable capture. Signup: ${record}`,
    );
    return { ok: true, via: "log" };
  }
}
