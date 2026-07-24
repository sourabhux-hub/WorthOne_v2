"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  children: ReactNode;
};

/**
 * Minimal accessible modal: backdrop blur, ESC + backdrop close, scroll lock,
 * focus moves to the panel and returns to the trigger on close. Custom overlay
 * only — never a native browser dialog.
 */
export function Modal({ open, onClose, labelledBy, children }: ModalProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  // Keep the latest onClose without making it an effect dependency — otherwise
  // the effect re-runs on every parent re-render (e.g. each keystroke) and
  // steals focus back to the panel, breaking typing.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus the first input when the modal opens so the user can type at once.
    const t = window.setTimeout(() => {
      const panel = panelRef.current;
      const firstField = panel?.querySelector<HTMLElement>("input, textarea");
      (firstField ?? panel)?.focus();
    }, 0);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = bodyOverflow;
      window.clearTimeout(t);
      prev?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.3 }}
        >
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            initial={{ opacity: 0, y: reduce ? 0 : 18, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: reduce ? 0.15 : 0.4, ease: EASE }}
            className="relative w-full max-w-sm rounded-[14px] border border-line bg-black-2 p-7 text-left shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] outline-none"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 text-grey transition-colors duration-200 hover:text-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
