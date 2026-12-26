import * as React from "react";
import { Icon } from "./Icon";
import { clampPercent, cx, LinkRoot } from "./utils";

export type StatCardVariant = "number" | "tile" | "gauge" | "row" | "bold";

export interface StatCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  /** The figure the card leads with ("12"). */
  value: React.ReactNode;
  /** The card's name ("Sections"). */
  label: React.ReactNode;
  /** A short supporting line ("4 types · 214 people"). */
  detail?: React.ReactNode;
  icon?: React.ReactNode;
  /** `number` is a square widget, `tile` a flat Fuel Yellow tile, `gauge` adds a bar, `row` is one line, `bold` has thick borders. */
  variant?: StatCardVariant;
  /** 0 to 100, for the bar in the `gauge` look. */
  progress?: number;
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/** A clickable card led by one number, for a section whose count says the most about it. */
export const StatCard = React.forwardRef<HTMLAnchorElement, StatCardProps>(
  ({ value, label, detail, icon, variant = "number", progress, asChild, className, children, ...props }, ref) => {
    const inner = (
      <>
        <span className="sla-stat-card__label">
          {icon ? <span className="sla-stat-card__icon">{icon}</span> : null}
          {label}
        </span>
        <span className="sla-stat-card__value">{value}</span>
        {variant === "gauge" && progress != null ? (
          <span
            className="sla-stat-card__gauge"
            role="progressbar"
            aria-label={typeof label === "string" ? label : "Progress"}
            aria-valuenow={Math.round(clampPercent(progress))}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span className="sla-stat-card__gauge-fill" style={{ width: `${clampPercent(progress)}%` }} />
          </span>
        ) : null}
        {detail ? <span className="sla-stat-card__detail">{detail}</span> : null}
        {variant === "row" ? <Icon name="chevron-right" size={20} className="sla-stat-card__arrow" /> : null}
      </>
    );
    return (
      <LinkRoot ref={ref} asChild={asChild} inner={inner} className={cx("sla-stat-card", `sla-stat-card--${variant}`, className)} {...props}>
        {children}
      </LinkRoot>
    );
  },
);
StatCard.displayName = "StatCard";
