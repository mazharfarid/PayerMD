import { ShieldCheck, MapPin, Plug } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "HIPAA Compliant", sub: "End-to-end PHI security" },
  { icon: MapPin, title: "Trusted Since 2013", sub: "All 50 U.S. states" },
  { icon: Plug, title: "100+ EHR Systems", sub: "Seamless integration" },
];

/** CureMD-style slim continuously scrolling text strip directly below the hero. */
export function TrustMarquee() {
  const row = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <section
      aria-label="PayerMD highlights"
      className="relative w-full overflow-hidden bg-white border-b border-mist py-3"
    >
      <ul className="sr-only">
        {ITEMS.map((i) => (
          <li key={i.title}>
            {i.title} — {i.sub}
          </li>
        ))}
      </ul>

      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={`${copy}-${idx}`} className="flex items-center shrink-0">
                  <div className="flex items-center gap-2 px-7 lg:px-10 text-[15px] font-normal text-[#222222] leading-snug whitespace-nowrap">
                    <Icon className="w-4 h-4 text-teal shrink-0" strokeWidth={1.75} />
                    <span>
                      {item.title} &mdash; {item.sub}
                    </span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-aqua/80 shrink-0" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
