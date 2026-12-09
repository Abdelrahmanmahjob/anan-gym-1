import type { ReactNode } from "react";

type WhatsAppButtonProps = {
  href: string;
  icon: ReactNode;
  label?: string;
  className?: string;
};

/** The official WhatsApp glyph is supplied by the project owner. */
export function WhatsAppButton({
  href,
  icon,
  label = "Contact us on WhatsApp",
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      aria-label={label}
      className={["c1-whatsapp-button", className].filter(Boolean).join(" ")}
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="c1-whatsapp-button__icon">
        {icon}
      </span>
    </a>
  );
}
