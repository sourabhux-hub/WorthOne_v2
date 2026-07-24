"use client";

import { useId, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Modal } from "./ui/modal";
import { Button } from "./ui/button";

type InviteCodeProps = {
  /** Text alignment of the trigger link. */
  align?: "left" | "right";
};

type Status = "idle" | "loading" | "success" | "error";

/**
 * "Have an invite code?" → opens a modal popup with Work Email + Invite code.
 * On submit, the code is validated server-side against the INVITE_CODES
 * allowlist; a valid submission shows a success state.
 */
export function InviteCode({ align = "right" }: InviteCodeProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const titleId = useId();

  function reset() {
    setEmail("");
    setCode("");
    setStatus("idle");
    setError("");
  }

  function close() {
    setOpen(false);
    // Clear after the exit animation so the form doesn't flash on reopen.
    window.setTimeout(reset, 300);
  }

  async function submit() {
    if (status === "loading") return;
    if (!email.trim() || !code.trim()) {
      setError("Please enter your work email and invite code.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setError(data.error ?? "That code isn't recognized.");
      }
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="font-sans text-sm text-cream/80 underline decoration-line underline-offset-[6px] transition-colors duration-300 hover:text-cream hover:decoration-gold"
      >
        Enter Invite Code
      </button>

      <Modal open={open} onClose={close} labelledBy={titleId}>
        {status === "success" ? (
          <div className="py-2 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-gold" aria-hidden="true" />
            <h2 id={titleId} className="mt-4 font-display text-2xl text-cream">
              Submitted successfully
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-grey" aria-live="polite">
              Welcome to the founding circle. We&rsquo;ll be in touch within the day.
            </p>
            <div className="mt-6">
              <Button variant="gold" onClick={close}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <h2 id={titleId} className="font-display text-2xl text-cream">
              Enter invite code
            </h2>
            <p className="mt-2 font-sans text-sm text-grey">
              Enter your details to unlock founding access.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <div>
                <label htmlFor="invite-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="invite-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  className="w-full rounded-[6px] border border-line bg-black/40 px-4 py-3 font-sans text-sm text-cream placeholder:text-grey-dim focus:border-gold/50"
                />
              </div>
              <div>
                <label htmlFor="invite-code" className="sr-only">
                  Invite code
                </label>
                <input
                  id="invite-code"
                  type="text"
                  autoComplete="off"
                  placeholder="Invite code"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                  }}
                  className="w-full rounded-[6px] border border-line bg-black/40 px-4 py-3 font-sans text-sm text-cream placeholder:text-grey-dim focus:border-gold/50"
                />
              </div>
            </div>

            <p className="mt-2 min-h-[1.1rem] font-sans text-xs text-grey" aria-live="polite">
              {status === "error" ? error : ""}
            </p>

            <div className="mt-4">
              <Button
                variant="gold"
                onClick={submit}
                disabled={status === "loading"}
                className="w-full justify-center"
              >
                {status === "loading" ? "Submitting…" : "Submit"}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
