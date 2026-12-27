import type { AppLocale } from "@/i18n/routing";

type MarqueeProps = {
  locale: AppLocale;
  frame?: "A" | "B";
  className?: string;
  variant?: "default" | "about";
};

const copy = {
  en: {
    blue: ["MOTION IS THE PRODUCT", "—", "NO LONG-TERM CONTRACT", "—", "FREE FIRST CLASS", "—"],
    lime: ["MOVE", "LIFT", "SWEAT", "BREATHE", "REPEAT"],
    label: "ANAN Gym highlights",
  },
  ar: {
    blue: ["الحركة هي جوهرنا", "—", "بدون عقود طويلة", "—", "أول كلاس مجاني", "—"],
    lime: ["تحرّك", "ارفع", "اعرق", "تنفّس", "كرّر"],
    label: "أبرز مزايا أنان جيم",
  },
} satisfies Record<AppLocale, { blue: string[]; lime: string[]; label: string }>;

function Cycle({ items, separator }: { items: string[]; separator: string }) {
  return (
    <span className="c1-marquee__cycle">
      {items.map((item, index) => (
        <span className="c1-marquee__item" key={`${item}-${index}`}>
          {index > 0 && separator && (
            <span aria-hidden="true" className="c1-marquee__separator">
              {separator}
            </span>
          )}
          <span>{item}</span>
        </span>
      ))}
    </span>
  );
}

export function Marquee({ locale, frame = "A", className, variant = "default" }: MarqueeProps) {
  const content = copy[locale];

  return (
    <div
      aria-label={content.label}
      className={["c1-marquee", className].filter(Boolean).join(" ")}
      data-frame={frame}
      data-variant={variant}
      dir={locale === "ar" ? "rtl" : "ltr"}
      role="group"
    >
      {variant === "default" && <div aria-hidden="true" className="c1-marquee__band c1-marquee__band--blue">
        <div className="c1-marquee__track c1-marquee__track--blue">
          <Cycle items={content.blue} separator="" />
          <Cycle items={content.blue} separator="" />
        </div>
      </div>}
      <div aria-hidden="true" className="c1-marquee__band c1-marquee__band--lime">
        <div className="c1-marquee__track c1-marquee__track--lime">
          <Cycle items={content.lime} separator="✦" />
          <Cycle items={content.lime} separator="✦" />
          {variant === "about" && <><Cycle items={content.lime} separator="✦" /><Cycle items={content.lime} separator="✦" /></>}
        </div>
      </div>
    </div>
  );
}
