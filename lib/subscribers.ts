import { promises as fs } from "fs";
import path from "path";
import type { EarlyAccessInput } from "./validation";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "early-access.jsonl");

type AddResult = { ok: true; via: "resend" | "file" } | { ok: false; error: string };

/**
 * Persist an early-access signup.
 * - If RESEND_API_KEY is set → add the contact to a Resend audience.
 * - Otherwise → append to .data/early-access.jsonl and log to the console.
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
  try {
    const record = JSON.stringify({
      email: input.email,
      firm: input.firm || null,
      at: new Date().toISOString(),
    });
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(DATA_FILE, record + "\n", "utf8");
    // eslint-disable-next-line no-console
    console.log(`[early-access] captured ${input.email}${input.firm ? ` (${input.firm})` : ""}`);
    return { ok: true, via: "file" };
  } catch (err) {
    // Serverless filesystems (e.g. Netlify) are read-only outside /tmp, so the
    // jsonl fallback can't persist. Log and treat as captured so the UX still
    // works — configure RESEND_API_KEY for durable capture in production.
    const message = err instanceof Error ? err.message : "Failed to store signup";
    // eslint-disable-next-line no-console
    console.warn(`[early-access] file store unavailable (${message}); captured ${input.email} in logs only`);
    return { ok: true, via: "file" };
  }
}
