import type { ReactNode } from "react";

type LogoProps = {
  children?: ReactNode;
  className?: string;
};

/** C1 reserves a 159×48 logo slot; the supplied official mark is not in this repo yet. */
export function Logo({ children, className }: LogoProps) {
  return (
    <span
      aria-label={children ? undefined : "Anan Sustainability logo placeholder"}
      className={["c1-logo-slot", className].filter(Boolean).join(" ")}
      role={children ? undefined : "img"}
    >
      {children}
    </span>
  );
}
