import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

type LegalPageProps = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

/** Shared minimal shell for the placeholder legal pages. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <main className="mx-auto min-h-svh max-w-2xl px-6 py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-sans text-sm text-grey transition-colors duration-300 hover:text-cream"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Worth One Plan
      </Link>

      <div className="mt-12 flex items-center gap-3">
        <Image src="/worth-w.png" alt="" width={48} height={29} className="h-8 w-auto object-contain" />
        <span className="font-sans text-xs tracking-[0.16em] text-grey">WORTH ONE PLAN</span>
      </div>

      <h1 className="mt-8 font-display text-[clamp(2rem,5vw,3.25rem)] leading-tight text-cream">
        {title}
      </h1>
      <p className="mt-3 font-sans text-sm text-grey-dim">Last updated {updated}</p>

      <div className="mt-10 flex flex-col gap-6 font-sans text-[1rem] leading-relaxed text-cream/80">
        {children}
      </div>
    </main>
  );
}
