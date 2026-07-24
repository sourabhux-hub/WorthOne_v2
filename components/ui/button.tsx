"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "gold" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-[6px] " +
  "font-sans text-[0.95rem] tracking-[-0.01em] transition-all duration-300 " +
  "ease-cinematic disabled:cursor-not-allowed disabled:opacity-50 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold " +
  "focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  gold:
    "px-9 py-[1.15rem] text-[1rem] leading-none bg-gold text-[#1a1611] font-medium " +
    "hover:bg-gold-bright hover:shadow-[0_0_40px_-6px_rgba(198,161,91,0.6)] " +
    "active:translate-y-px active:bg-gold-deep",
  ghost:
    "px-1.5 py-1 text-cream/85 hover:text-cream " +
    "underline underline-offset-[6px] decoration-line hover:decoration-gold",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "gold", className = "", children, ...props }, ref) {
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);
