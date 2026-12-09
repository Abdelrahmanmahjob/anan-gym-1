import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "outline" | "inverse";
export type ButtonDirection = "ltr" | "rtl";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  href?: string;
  label?: string;
  variant?: ButtonVariant;
  direction?: ButtonDirection;
  showArrow?: boolean;
};

function ButtonContent({
  label,
  direction,
  showArrow,
}: {
  label: string;
  direction: ButtonDirection;
  showArrow: boolean;
}) {
  const arrow = direction === "rtl" ? "←" : "→";

  return (
    <>
      {direction === "rtl" && showArrow && (
        <span aria-hidden="true" className="c1-button__arrow">
          {arrow}
        </span>
      )}
      <span className="c1-button__label">{label}</span>
      {direction === "ltr" && showArrow && (
        <span aria-hidden="true" className="c1-button__arrow">
          {arrow}
        </span>
      )}
    </>
  );
}

export function Button({
  href,
  label = "Join now",
  variant = "primary",
  direction = "ltr",
  showArrow = true,
  className,
  type = "button",
  ...buttonProps
}: ButtonProps) {
  const classNames = ["c1-button", `c1-button--${variant}`, className]
    .filter(Boolean)
    .join(" ");
  const contentProps = { label, direction, showArrow };

  if (href) {
    return (
      <a className={classNames} dir={direction} href={href}>
        <ButtonContent {...contentProps} />
      </a>
    );
  }

  return (
    <button
      {...buttonProps}
      className={classNames}
      dir={direction}
      type={type}
    >
      <ButtonContent {...contentProps} />
    </button>
  );
}
