"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EarlyAccess } from "./early-access";

const EASE = [0.16, 1, 0.3, 1] as const;

const HEADLINE = "What if every client report took minutes instead of evenings?";
// These words carry bold weight; the rest stay regular.
const BOLD_WORDS = new Set(["took", "minutes", "evenings"]);

export function Hero() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hold the poster frame when the visitor prefers reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduce) video.pause();
    else void video.play().catch(() => {});
  }, [reduce]);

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
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 py-16 sm:py-24"
    >
      {/* Background video. Playback is started in an effect rather than via the
          autoPlay attribute — useReducedMotion() is false during SSR, so
          autoPlay={!reduce} rendered a different attribute on the server than on
          a reduced-motion client and broke hydration for the whole root. */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-bg.png"
        aria-hidden="true"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Warm near-black overlay at 90% opacity */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(18, 16, 14, 0.9)" }}
        aria-hidden="true"
      />

      {/* Ambient breathing gold glow */}
      <div className="hero-glow animate-breathe" aria-hidden="true" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        {/* Brand lockup — centered above the headline. Carries the wordmark now
            that the fixed header has been removed, so it runs larger. */}
        <motion.div variants={rise} className="mb-8 sm:mb-10">
          <Image
            src="/worth-lockup.png"
            alt="Worth One Plan"
            width={340}
            height={308}
            sizes="200px"
            className="h-24 w-auto object-contain sm:h-32"
            priority
          />
        </motion.div>

        <motion.h1
          variants={wordContainer}
          className="w-full font-display text-[clamp(2rem,min(6.4vw,7.6vh),5rem)] font-semibold leading-[1.05] text-cream"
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
                    : "font-semibold"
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
          className="mt-5 w-full max-w-2xl font-sans text-base leading-[1.65] text-cream/75 sm:mt-7 sm:text-[1.05rem] sm:leading-[1.7]"
        >
          Worth One Plan is redefining how financial advisors create client
          reports. Request Early Access to experience a faster, smarter way to
          deliver polished client documentation before public launch.
        </motion.p>

        <motion.div variants={rise} className="mt-7 w-full sm:mt-9">
          <EarlyAccess />
        </motion.div>
      </motion.div>
    </section>
  );
}
