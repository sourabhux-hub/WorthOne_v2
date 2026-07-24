"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { InviteCode } from "./invite-code";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ease-cinematic ${
        scrolled
          ? "border-b border-line bg-black/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 sm:py-8">
        <a href="#top" className="flex items-center gap-4" aria-label="Worth One Plan — home">
          <Image
            src="/worth-lockup.png"
            alt="Worth One Plan"
            width={90}
            height={82}
            className="h-16 w-auto object-contain sm:h-[72px]"
            priority
          />
          <span className="hidden font-sans text-[0.6rem] tracking-[0.1em] text-grey-dim/75 sm:block">
            by Worth Advisors
          </span>
        </a>

        <InviteCode align="right" />
      </div>
    </header>
  );
}
