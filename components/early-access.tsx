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

  return (
    <div className="min-h-[76px]">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="font-display text-2xl text-cream"
            aria-live="polite"
          >
            {doneMessage}
          </motion.p>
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
