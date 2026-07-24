import Image from "next/image";
import { Reveal } from "./ui/reveal";

/**
 * Full-width brand statement — a storytelling pause between How It Works and
 * Who It's For. A darkened photographic background carries the mood.
 */
export function BrandStatement() {
  return (
    <section className="relative overflow-hidden bg-[#211d16] px-6 py-24 sm:py-32">
      {/* Background image */}
      <Image
        src="/brand-statement-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none select-none object-cover"
        aria-hidden="true"
      />
      {/* Readability tint over the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(20,18,14,0.86) 0%, rgba(20,18,14,0.72) 55%, rgba(20,18,14,0.6) 100%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.08] text-cream">
            Less formatting. More advising.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl font-sans text-[1.05rem] leading-[1.7] text-grey">
            Worth One Plan gives advisors more time for the conversations that
            matter.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
