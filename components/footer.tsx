import Image from "next/image";
import { Linkedin, Instagram } from "lucide-react";

// X (Twitter) — not in lucide's stable set; inline the glyph.
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.65l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const socials = [
  { label: "Worth Advisors on LinkedIn", href: "https://www.linkedin.com/company/worthadvisors", Icon: Linkedin },
  { label: "Worth Advisors on X", href: "https://x.com", Icon: XIcon },
  { label: "Worth Advisors on Instagram", href: "https://www.instagram.com", Icon: Instagram },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-black-2/50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/worth-lockup.png"
            alt="Worth Advisors"
            width={160}
            height={145}
            className="h-20 w-auto object-contain opacity-95"
          />

          <p className="mt-6 max-w-2xl font-display text-xl leading-relaxed text-cream/85">
            Worth One Plan transforms your existing client data into polished,
            client-ready reports &mdash; so you can spend less time formatting and
            more time advising.
          </p>
        </div>

        {/* Last line — links + copyright on the left, social icons on the right */}
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-sm text-grey">
            <a
              href="https://www.worthadvisors.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-cream"
            >
              Worth Advisors
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-line" />
            <span className="text-grey-dim">
              © 2026 Worth Advisors. All rights reserved.
            </span>
          </div>

          <nav className="flex items-center gap-5" aria-label="Social">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-grey transition-colors duration-300 hover:text-gold"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
