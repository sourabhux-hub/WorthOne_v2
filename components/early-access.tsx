"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { earlyAccessSchema, type EarlyAccessInput } from "@/lib/validation";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Gold seal for the confirmation: the disc scales in, a single ring pulses
 * outward, and the check draws itself stroke-first.
 */
function CheckSeal({ reduce }: { reduce: boolean }) {
  return (
    <motion.span
      initial={{ scale: reduce ? 1 : 0.65, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: reduce ? 0.25 : 0.65, ease: EASE, delay: reduce ? 0 : 0.08 }}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10"
    >
      {!reduce && <span className="confirm-ring" aria-hidden="true" />}
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <motion.path
          d="M5 12.5 10 17.5 19 7.5"
          stroke="rgb(var(--gold))"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: EASE, delay: reduce ? 0 : 0.32 }}
        />
      </svg>
    </motion.span>
  );
}

/**
 * Hero capture: a Work Email field and the Request Early Access button, shown
 * inline from the start. On success the form is replaced with a confirmation.
 */
export function EarlyAccess() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [doneMessage, setDoneMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EarlyAccessInput>({
    resolver: zodResolver(earlyAccessSchema),
    defaultValues: { email: "", firm: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setDoneMessage(data.message);
        setDone(true);
      } else {
        setServerError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  });

  const transition = { duration: reduce ? 0.25 : 0.6, ease: EASE };

  // Lead with the first sentence, drop the remainder to a quieter second line.
  // Falls back to the whole string if the server ever sends a single sentence.
  const split = doneMessage.indexOf(". ");
  const headline = split > -1 ? doneMessage.slice(0, split + 1) : doneMessage;
  const tail = split > -1 ? doneMessage.slice(split + 2) : "";

  return (
    <div className="min-h-[76px]">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="mx-auto flex w-full max-w-xl items-center gap-4 rounded-[8px] border border-gold/30 bg-black-2/70 px-5 py-4 text-left shadow-[0_0_50px_-20px_rgba(198,161,91,0.45)]"
            aria-live="polite"
          >
            <CheckSeal reduce={!!reduce} />
            <div className="min-w-0">
              <p className="font-display text-[1.15rem] font-semibold leading-tight text-cream sm:text-[1.3rem]">
                {headline}
              </p>
              {tail && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduce ? 0.2 : 0.7, ease: EASE, delay: reduce ? 0 : 0.5 }}
                  className="mt-0.5 font-sans text-[0.875rem] leading-snug text-grey"
                >
                  {tail}
                </motion.p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={transition}
            className="mx-auto w-full max-w-xl"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <label htmlFor="ea-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="ea-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Work email"
                  aria-invalid={errors.email ? "true" : "false"}
                  {...register("email")}
                  className="w-full rounded-[6px] border border-line bg-black-2/70 px-4 py-3.5 font-sans text-[0.95rem] text-cream placeholder:text-grey-dim focus:border-gold/50"
                />
              </div>
              <Button type="submit" variant="gold" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Request Early Access"}
                {!isSubmitting && (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-cinematic group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </Button>
            </div>

            <p className="mt-2 min-h-[1.1rem] font-sans text-xs text-grey" aria-live="polite">
              {errors.email?.message || serverError}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
