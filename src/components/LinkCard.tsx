import * as React from "react";
import { CardChips } from "./CardChips";
import type { CardChip } from "./CardChips";
import { Icon } from "./Icon";
import { cx, LinkRoot, trackGlow } from "./utils";

export type LinkCardVariant = "outlined" | "reveal" | "tonal" | "elevated" | "footer" | "glow" | "bold" | "glass" | "clay" | "mono";

export interface LinkCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** An icon in a tile beside the title. */
  icon?: React.ReactNode;
  /** The look. `outlined` is the default; see the docs for all ten. */
  variant?: LinkCardVariant;
  /** A small label above the title ("Settings / 03"). */
  eyebrow?: React.ReactNode;
  /** Value chips under the description ("12 sections"). */
  chips?: CardChip[];
  /** The words of an action row ("Open sections"), with an arrow. */
  action?: React.ReactNode;
  /** A last row under a divider: an AvatarGroup, a date, a Progress bar. */
  footer?: React.ReactNode;
  /** Dashed outline, for a section with nothing set up yet. */
  empty?: boolean;
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/** A card that opens one section of an app, and can show where that section stands before it is opened. */
export const LinkCard = React.forwardRef<HTMLAnchorElement, LinkCardProps>(
  ({ title, description, icon, variant = "outlined", eyebrow, chips, action, footer, empty, asChild, className, children, onPointerMove, ...props }, ref) => {
    const inner = (
      <>
        {eyebrow ? <span className="sla-link-card__eyebrow">{eyebrow}</span> : null}
        <span className="sla-link-card__main">
          {icon ? <span className="sla-link-card__icon">{icon}</span> : null}
          <span className="sla-link-card__text">
            <span className="sla-link-card__title">{title}</span>
            {description ? <span className="sla-link-card__description">{description}</span> : null}
          </span>
          <Icon name={variant === "mono" ? "arrow-up-right" : "chevron-right"} size={20} className="sla-link-card__arrow" />
        </span>
        {chips?.length ? <CardChips items={chips} dashed={empty} className="sla-link-card__chips" /> : null}
        {action ? (
          <span className="sla-link-card__action">
            {action}
            <Icon name="arrow-right" />
          </span>
        ) : null}
        {footer ? <span className="sla-link-card__footer">{footer}</span> : null}
      </>
    );
    return (
      <LinkRoot
        ref={ref}
        asChild={asChild}
        inner={inner}
        className={cx("sla-link-card", `sla-link-card--${variant}`, empty && "sla-link-card--empty", className)}
        onPointerMove={variant === "glow" ? (e) => { trackGlow(e); onPointerMove?.(e); } : onPointerMove}
        {...props}
      >
        {children}
      </LinkRoot>
    );
  },
);
LinkCard.displayName = "LinkCard";
