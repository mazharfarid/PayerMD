import { ShieldCheck, MapPin, Plug } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "HIPAA Compliant", sub: "End-to-end PHI security" },
  { icon: MapPin, title: "Trusted Since 2013", sub: "All 50 U.S. states" },
  { icon: Plug, title: "100+ EHR Systems", sub: "Seamless integration" },
];

/** CureMD-style continuously scrolling text strip shown directly below the hero. */
export function TrustMarquee() {
  // Repeat items so the track is always wider than the viewport, then duplicate for a seamless loop.
  const row = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <section
      aria-label="PayerMD highlights"
      className="relative w-full overflow-hidden bg-white border-b border-mist py-5 lg:py-6"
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
                  <div className="flex items-center gap-3 px-8 lg:px-12">
                    <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-teal shrink-0" strokeWidth={1.75} />
                    <span className="text-[20px] lg:text-[26px] font-semibold text-navy whitespace-nowrap">
                      {item.title}
                    </span>
                    <span className="text-[16px] lg:text-[20px] font-normal text-slate-body whitespace-nowrap">
                      {item.sub}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-aqua shrink-0" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

