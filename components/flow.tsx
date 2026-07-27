"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Sparkles, Check, FileText, Download, ArrowUp } from "lucide-react";
import { Reveal } from "./ui/reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

// Worth AI reasoning, one line per data source + the write step.
const STEPS = [
  { source: "Orion", text: "Pulling the latest holdings" },
  { source: "Redtail", text: "Reading the client’s notes" },
  { source: "Google Drive", text: "Gathering supporting documents" },
  { source: null, text: "Writing a plain-language summary" },
] as const;

// Rotating examples so the workflow feels alive rather than static.
const SCENARIOS = [
  {
    prompt: "Draft a rebalancing summary for the Henderson family.",
    title: "Portfolio Rebalancing Summary",
    client: "Henderson Family",
  },
  {
    prompt: "Put together an annual review for the Whitfields.",
    title: "Annual Review",
    client: "Whitfield Family",
  },
  {
    prompt: "Summarize retirement readiness for James Carter.",
    title: "Retirement Summary",
    client: "James Carter",
  },
  {
    prompt: "Prepare a quarterly portfolio review for the Nguyen Trust.",
    title: "Portfolio Review",
    client: "Nguyen Trust",
  },
] as const;

const FORMATS = ["PDF", "Word", "PowerPoint", "Excel"] as const;

// Per-scenario timeline: 0 = prompt sent · 1–4 = reasoning · 5 = ready · 6 = hold
const TOTAL = 7;
const TICK_MS = 1250;

export function Flow() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) {
      setTick(TOTAL - 1); // completed state of the first scenario, no motion
      return;
    }
    if (!inView) return;
    const id = setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const step = tick % TOTAL;
  const scenarioIndex = Math.floor(tick / TOTAL) % SCENARIOS.length;
  const scenario = SCENARIOS[scenarioIndex];

  const completed = Math.min(step, STEPS.length);
  const working = step >= 1 && completed < STEPS.length ? completed : -1;
  const reportReady = step >= 5;

  return (
    <section id="how-it-works" className="relative px-6 pt-32 pb-16 sm:pt-44 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-sans text-[0.8rem] uppercase tracking-eyebrow text-gold">
            How it works · Worth AI
          </p>
          <h2 className="mx-auto mt-5 max-w-2xl text-center font-display text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.1] text-cream">
            From one conversation to a finished report.
          </h2>
        </Reveal>

        <Reveal delay={0.1} y={32}>
          <div
            ref={ref}
            className="mt-14 flex flex-col items-stretch gap-4 md:flex-row md:items-stretch md:gap-0"
          >
            <ChatCard active={step === 0} prompt={scenario.prompt} scenarioKey={scenarioIndex} />
            <Connector active={completed >= 1} />
            <WorkCard completed={completed} working={working} />
            <Connector active={reportReady} />
            <ReportCard
              ready={reportReady}
              title={scenario.title}
              client={scenario.client}
              scenarioKey={scenarioIndex}
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-12 text-center font-sans text-[0.95rem] leading-relaxed text-grey">
            Generate client documentation in{" "}
            <span className="font-semibold text-cream">20 minutes</span> that used
            to <span className="font-semibold text-cream">take 5 hours</span>,
            start to finish.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Connector ---------- */

function Connector({ active }: { active: boolean }) {
  return (
    <div className="flex shrink-0 items-center justify-center py-1 md:w-14 md:py-0">
      <div className="relative h-7 w-px overflow-hidden bg-line md:h-px md:w-full">
        {active && <span className="hidden md:block flow-dot-x" aria-hidden="true" />}
      </div>
    </div>
  );
}

/* ---------- Card shell ---------- */

function Card({
  emphasized = false,
  children,
}: {
  emphasized?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative flex flex-1 flex-col rounded-[12px] border p-5 ${
        emphasized
          ? "border-gold/30 bg-black-2/80 md:flex-[1.35]"
          : "border-line bg-black-2/55"
      }`}
    >
      {emphasized && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[12px]"
          style={{ boxShadow: "0 0 40px -12px rgba(198,161,91,0.4) inset" }}
        />
      )}
      {children}
    </div>
  );
}

/* ---------- 1 · Chat ---------- */

function TypingDots() {
  return (
    <span className="ml-1 inline-flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-gold flow-pulse"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

function ChatCard({
  active,
  prompt,
  scenarioKey,
}: {
  active: boolean;
  prompt: string;
  scenarioKey: number;
}) {
  return (
    <Card>
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
        <span className="font-sans text-sm font-medium text-cream">Worth AI</span>
        <span className="ml-auto font-sans text-[0.7rem] uppercase tracking-[0.16em] text-grey">
          Chat
        </span>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-end gap-3">
        <div className="flex min-h-[3.5rem] justify-end">
          <AnimatePresence mode="wait">
            <motion.p
              key={scenarioKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="max-w-[15rem] rounded-2xl rounded-br-sm bg-gold/12 px-4 py-2.5 text-right font-sans text-sm leading-snug text-cream"
            >
              {prompt}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2 font-sans text-xs text-grey">
          <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>Worth AI</span>
          {active ? (
            <TypingDots />
          ) : (
            <span className="ml-1 inline-flex items-center gap-1.5 text-grey-dim">
              <Check className="h-3 w-3 text-gold" aria-hidden="true" />
              on it
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-full border border-line bg-black/40 px-3 py-2">
        <span className="flex-1 truncate font-sans text-xs text-grey-dim">
          Ask Worth AI…
        </span>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-[#1a1611] ${
            active ? "flow-pulse" : ""
          }`}
          aria-hidden="true"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </span>
      </div>
    </Card>
  );
}

/* ---------- 2 · Worth AI drafting ---------- */

function WorkCard({ completed, working }: { completed: number; working: number }) {
  return (
    <Card emphasized>
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
        <span className="font-sans text-sm font-medium text-cream">Worth AI</span>
        <span className="ml-auto font-sans text-[0.7rem] uppercase tracking-[0.16em] text-grey">
          Drafting
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
        {STEPS.map((s, i) => {
          const done = i < completed;
          const isWorking = i === working;
          const shown = done || isWorking;
          return (
            <motion.li
              key={i}
              initial={false}
              animate={{ opacity: shown ? 1 : 0.32, x: shown ? 0 : -6 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex items-center gap-2.5 font-sans text-[0.82rem]"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                {done ? (
                  <Check className="h-3.5 w-3.5 text-gold" />
                ) : (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isWorking ? "bg-gold flow-pulse" : "bg-grey-dim"
                    }`}
                  />
                )}
              </span>
              <span className={shown ? "text-cream" : "text-grey"}>{s.text}</span>
              {s.source && (
                <span className="ml-auto shrink-0 rounded-full border border-line px-2 py-0.5 font-sans text-[0.65rem] text-grey">
                  {s.source}
                </span>
              )}
            </motion.li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ---------- 3 · Report + download ---------- */

function ReportCard({
  ready,
  title,
  client,
  scenarioKey,
}: {
  ready: boolean;
  title: string;
  client: string;
  scenarioKey: number;
}) {
  return (
    <Card>
      <div className="flex items-start gap-2">
        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
        <div className="min-h-[2.5rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={scenarioKey}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="font-sans text-sm font-medium leading-tight text-cream">
                {title}
              </span>
              <p className="mt-1 font-sans text-xs text-grey">
                {client} ·{" "}
                <span className={ready ? "text-gold" : "text-grey-dim"}>
                  {ready ? "Ready" : "Drafting…"}
                </span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div
        className="mt-4 flex flex-col gap-2 transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0.4 }}
        aria-hidden="true"
      >
        <div className="h-1.5 w-4/5 rounded-full bg-cream/20" />
        <div className="h-1.5 w-full rounded-full bg-cream/12" />
        <div className="mt-1 flex gap-2">
          <div className="h-6 flex-1 rounded bg-cream/[0.08]" />
          <div className="h-6 flex-1 rounded bg-cream/[0.08]" />
          <div className="h-6 flex-1 rounded bg-cream/[0.08]" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {FORMATS.map((f) => (
          <span
            key={f}
            className="rounded-full border border-line px-2.5 py-0.5 font-sans text-[0.68rem] text-grey"
          >
            {f}
          </span>
        ))}
      </div>

      <div
        className={`mt-4 inline-flex items-center gap-2 rounded-[6px] px-4 py-2 font-sans text-sm transition-colors duration-500 ${
          ready ? "bg-gold text-[#1a1611]" : "border border-line text-grey-dim"
        }`}
      >
        <Download className={`h-4 w-4 ${ready ? "flow-pulse" : ""}`} aria-hidden="true" />
        Download
      </div>
    </Card>
  );
}
