import Image from "next/image";
import { Reveal } from "./ui/reveal";

type Audience = {
  icon: string;
  title: string;
  body: string;
};

const AUDIENCES: Audience[] = [
  {
    icon: "/cards/independent-rias.png",
    title: "Independent RIAs",
    body: "Deliver more client work without growing your team.",
  },
  {
    icon: "/cards/wealth-management.png",
    title: "Wealth Management Firms",
    body: "Consistent, on-brand client deliverables across every advisor.",
  },
  {
    icon: "/cards/broker-dealers.png",
    title: "Broker Dealers",
    body: "Keep every affiliated advisor compliant and on-message.",
  },
  {
    icon: "/cards/enterprise-teams.png",
    title: "Enterprise Advisory Teams",
    body: "Scale client output across regions from a single platform.",
  },
];

/**
 * "Who it's for" — dark-theme band matching the site canvas. Four advisory
 * audiences with their 3D icons on raised cards.
 */
export function Audiences() {
  return (
    <section
      id="who-its-for"
      className="relative overflow-hidden bg-black px-6 pb-28 pt-16 sm:pb-40 sm:pt-20"
    >
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-sans text-[0.8rem] uppercase tracking-eyebrow text-gold">
            Who it&rsquo;s for
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-center font-display text-[clamp(1.9rem,4.5vw,3.25rem)] font-semibold leading-[1.08] text-cream">
            Built for every kind of advisory practice.
          </h2>
        </Reveal>

        <div className="group mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08} y={28} className="h-full">
              <article className="group/card relative flex h-full flex-col items-center rounded-[16px] border border-line bg-black-2/60 p-8 text-center transition-all duration-300 ease-cinematic group-hover:scale-[0.97] group-hover:opacity-55 group-hover:blur-[2px] hover:!scale-[1.05] hover:!opacity-100 hover:!blur-0 hover:z-10 hover:border-gold/30 hover:shadow-[0_0_50px_-12px_rgba(198,161,91,0.28)]">
                <div className="flex h-28 items-center justify-center">
                  <Image
                    src={a.icon}
                    alt=""
                    width={360}
                    height={240}
                    sizes="180px"
                    className="h-24 w-auto object-contain transition-transform duration-300 ease-cinematic group-hover/card:scale-110"
                  />
                </div>
                <h3 className="mt-6 font-display text-xl leading-tight text-cream">
                  {a.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-grey">
                  {a.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
