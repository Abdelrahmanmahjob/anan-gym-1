import type { ReactNode } from "react";

export type SocialPlatform = "instagram" | "x" | "tiktok" | "youtube";

type SocialButtonProps = {
  href: string;
  label: string;
  platform: SocialPlatform;
  icon: ReactNode;
  className?: string;
};

/** The user supplies the official icon; this component does not redraw Figma artwork. */
export function SocialButton({
  href,
  label,
  platform,
  icon,
  className,
}: SocialButtonProps) {
  return (
    <a
      aria-label={label}
      className={["c1-social-button", className].filter(Boolean).join(" ")}
      data-platform={platform}
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="c1-social-button__icon">
        {icon}
      </span>
    </a>
  );
}
