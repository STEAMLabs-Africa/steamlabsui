import * as React from "react";
import { Icon } from "./Icon";
import { clampPercent, cx, Slot, trackGlow } from "./utils";

export interface HubLink {
  label: React.ReactNode;
  href?: string;
  /** Pass a router link here instead of `href` to navigate client-side. */
  link?: React.ReactElement;
  /** A count or short status on the right ("12", "214/240"). */
  meta?: React.ReactNode;
  /** 0 to 100. Draws a small bar in the `progress` look. */
  value?: number;
}

export interface HubCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** The pages inside this section. Each becomes its own link. */
  links: HubLink[];
  /** `progress` adds a small bar to each link; `glow` is the dark look with a pointer-following glow. */
  variant?: "plain" | "progress" | "glow";
}

/** A card that lists the pages inside a section, so people go straight to the one they need. */
export const HubCard = React.forwardRef<HTMLDivElement, HubCardProps>(
  ({ title, description, icon, links, variant = "plain", className, onPointerMove, ...props }, ref) => (
    <div
      ref={ref}
      className={cx("sla-hub-card", variant !== "plain" && `sla-hub-card--${variant}`, className)}
      onPointerMove={variant === "glow" ? (e) => { trackGlow(e); onPointerMove?.(e); } : onPointerMove}
      {...props}
    >
      <div className="sla-hub-card__header">
        {icon ? <span className="sla-hub-card__icon">{icon}</span> : null}
        <div className="sla-hub-card__text">
          <h3 className="sla-hub-card__title">{title}</h3>
          {description ? <p className="sla-hub-card__description">{description}</p> : null}
        </div>
      </div>
      <ul className="sla-hub-card__links">
        {links.map((l, i) => {
          const inner = (
            <>
              <span className="sla-hub-card__label">{l.label}</span>
              {variant === "progress" && l.value != null ? (
                <span className="sla-hub-card__bar" aria-hidden>
                  <span className="sla-hub-card__bar-fill" style={{ width: `${clampPercent(l.value)}%` }} />
                </span>
              ) : null}
              {l.meta != null ? <span className="sla-hub-card__meta">{l.meta}</span> : null}
              <Icon name="chevron-right" className="sla-hub-card__chevron" />
            </>
          );
          return (
            <li key={i}>
              {l.link ? (
                <Slot className="sla-hub-card__link">{React.cloneElement(l.link, {}, inner)}</Slot>
              ) : (
                <a href={l.href} className="sla-hub-card__link">{inner}</a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  ),
);
HubCard.displayName = "HubCard";
