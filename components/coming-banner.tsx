/**
 * Closing banner beneath the footer — the launch note, in warm gold.
 */
export function ComingBanner() {
  return (
    <div className="bg-gold text-[#17140f]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1 px-6 py-6 text-center sm:flex-row sm:gap-3">
        <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em]">
          Coming Soon
        </span>
        <span aria-hidden="true" className="hidden h-4 w-px bg-black/25 sm:block" />
        <span className="font-display text-lg sm:text-xl">
          Launching September 2026
        </span>
      </div>
    </div>
  );
}
