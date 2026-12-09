import type { AnchorHTMLAttributes } from "react";

export type NavigationItemState = "default" | "hover" | "active";

type NavigationItemProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children"
> & {
  label: string;
  state?: NavigationItemState;
};

export function NavigationItem({
  label,
  state = "default",
  className,
  ...linkProps
}: NavigationItemProps) {
  const classNames = ["c1-nav-item", className].filter(Boolean).join(" ");

  return (
    <a
      {...linkProps}
      aria-current={state === "active" ? "page" : undefined}
      className={classNames}
      data-state={state}
    >
      <span className="c1-nav-item__label">{label}</span>
      <span aria-hidden="true" className="c1-nav-item__indicator" />
    </a>
  );
}
