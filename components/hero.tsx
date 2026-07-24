"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EarlyAccess } from "./early-access";

const EASE = [0.16, 1, 0.3, 1] as const;

const HEADLINE = "What if every client report took minutes instead of evenings?";
// These words carry bold weight; the rest stay regular.
const BOLD_WORDS = new Set(["took", "minutes", "evenings"]);

export function Hero() {
  const reduce = useReducedMotion();

  // Parent orchestrates the unhurried load sequence.
  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.06,
        delayChildren: reduce ? 0 : 0.15,
      },
    },
  };

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.4 : 0.9, ease: EASE },
    },
  };

  // Headline reveals word by word behind a mask.
  const words = HEADLINE.split(" ");
  const wordContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.045,
        delayChildren: reduce ? 0 : 0.35,
      },
    },
  };
  const word: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : "0.5em" },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.4 : 0.9, ease: EASE },
    },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pb-16 pt-32 sm:pb-24 sm:pt-40"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Warm near-black overlay at 94% opacity — video reads as faint texture */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(18, 16, 14, 0.975)" }}
        aria-hidden="true"
      />

      {/* Ambient breathing gold glow */}
      <div className="hero-glow animate-breathe" aria-hidden="true" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-4xl"
      >
        <motion.p
          variants={rise}
          className="font-sans text-[0.8rem] uppercase tracking-eyebrow text-gold"
        >
          Founding Access · By Invitation
        </motion.p>

        <motion.h1
          variants={wordContainer}
          className="mt-4 font-display text-[clamp(2rem,min(6.4vw,7.6vh),5rem)] font-normal leading-[1.05] text-cream sm:mt-6"
        >
          {words.map((w, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom pb-[0.2em] -mb-[0.2em]"
            >
              <motion.span
                variants={word}
                className={`inline-block ${
                  BOLD_WORDS.has(w.replace(/[^a-z]/gi, "").toLowerCase())
                    ? "font-bold"
                    : "font-normal"
                }`}
              >
                {w}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={rise}
          className="mt-5 max-w-2xl font-sans text-base leading-[1.65] text-cream/75 sm:mt-7 sm:text-[1.05rem] sm:leading-[1.7]"
        >
          Worth One Plan is redefining how financial advisors create client
          reports. Request Early Access to experience a faster, smarter way to
          deliver polished client documentation before public launch.
        </motion.p>

        <motion.div variants={rise} className="mt-7 sm:mt-9">
          <EarlyAccess />
        </motion.div>
      </motion.div>
    </section>
  );
}
