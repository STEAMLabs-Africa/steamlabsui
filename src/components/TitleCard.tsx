import * as React from "react";
import { Icon } from "./Icon";
import { cx, LinkRoot } from "./utils";

export interface TitleCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  /** One or two short words, set very large and outlined. */
  title: React.ReactNode;
  description?: React.ReactNode;
  /** A small label in the top row ("03", "Settings / 03"). */
  eyebrow?: React.ReactNode;
  /** A line of detail under the title ("12 sections · 4 types"). */
  meta?: React.ReactNode;
  /** `fill` is Clover Green; `mono` is dark grey with monospace details. */
  variant?: "fill" | "mono";
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/** A card whose title is the graphic: an outlined word that fills with colour on hover and focus. */
export const TitleCard = React.forwardRef<HTMLAnchorElement, TitleCardProps>(
  ({ title, description, eyebrow, meta, variant = "fill", asChild, className, children, ...props }, ref) => {
    const inner = (
      <>
        <span className="sla-title-card__top">
          <span className="sla-title-card__eyebrow">{eyebrow}</span>
          <Icon name={variant === "mono" ? "arrow-up-right" : "arrow-right"} className="sla-title-card__arrow" />
        </span>
        <span className="sla-title-card__title">{title}</span>
        {description ? <span className="sla-title-card__description">{description}</span> : null}
        {meta ? <span className="sla-title-card__meta">{meta}</span> : null}
      </>
    );
    return (
      <LinkRoot ref={ref} asChild={asChild} inner={inner} className={cx("sla-title-card", variant === "mono" && "sla-title-card--mono", className)} {...props}>
        {children}
      </LinkRoot>
    );
  },
);
TitleCard.displayName = "TitleCard";
