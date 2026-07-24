import Image from "next/image";
import { Reveal } from "./ui/reveal";

/**
 * Full-width brand statement — a storytelling pause between How It Works and
 * Who It's For. A darkened photographic background sits behind the copy, with
 * a warm gold glow anchored to the right.
 */
export function BrandStatement() {
  return (
    <section className="relative overflow-hidden bg-[#211d16] px-6 py-24 sm:py-32">
      {/* Background image */}
      <Image
        src="/brand-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
        aria-hidden="true"
      />
      {/* Dark overlay for text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: "rgba(24, 21, 16, 0.7)" }}
      />
      {/* Warm gold glow on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 85% at 100% 50%, rgba(198,161,91,0.16), rgba(33,29,22,0) 72%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.08] text-cream">
            Less formatting. More advising.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl font-sans text-[1.05rem] leading-[1.7] text-cream/70">
            Worth One Plan gives advisors more time for the conversations that
            matter.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
