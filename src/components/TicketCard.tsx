import * as React from "react";
import { Icon } from "./Icon";
import { clampPercent, cx, LinkRoot } from "./utils";

export interface TicketCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** What sits on the stub: an icon or a figure. */
  stub: React.ReactNode;
  /** A tiny label under it ("Sections"). */
  stubLabel?: React.ReactNode;
  /** The left of the bottom row ("12 sections"). */
  meta?: React.ReactNode;
  /** The right of the bottom row. Defaults to "Open". */
  action?: React.ReactNode;
  /** 0 to 100. Adds a progress bar under the title. */
  progress?: number;
  /** The words above the bar ("214 of 240 people placed"), also read by screen readers. */
  progressLabel?: string;
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/**
 * A card shaped like a ticket: a Clover Green stub, a perforation and two notches.
 * The notches take the colour behind the card from `--ticket-ground` (the page background by default).
 */
export const TicketCard = React.forwardRef<HTMLAnchorElement, TicketCardProps>(
  ({ title, description, stub, stubLabel, meta, action = "Open", progress, progressLabel, asChild, className, children, ...props }, ref) => {
    const inner = (
      <>
        <span className="sla-ticket-card__stub">
          <span className="sla-ticket-card__stub-value">{stub}</span>
          {stubLabel ? <span className="sla-ticket-card__stub-label">{stubLabel}</span> : null}
        </span>
        <span className="sla-ticket-card__body">
          <span className="sla-ticket-card__title">{title}</span>
          {description ? <span className="sla-ticket-card__description">{description}</span> : null}
          {progress != null ? (
            <>
              {progressLabel ? <span className="sla-ticket-card__progress-label" aria-hidden>{progressLabel}</span> : null}
              <span
                className="sla-ticket-card__gauge"
                role="progressbar"
                aria-label={progressLabel ?? "Progress"}
                aria-valuenow={Math.round(clampPercent(progress))}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span className="sla-ticket-card__gauge-fill" style={{ width: `${clampPercent(progress)}%` }} />
              </span>
            </>
          ) : null}
          <span className="sla-ticket-card__meta">
            <span>{meta}</span>
            <span className="sla-ticket-card__action">
              {action}
              <Icon name="arrow-right" size={14} />
            </span>
          </span>
        </span>
      </>
    );
    return (
      <LinkRoot ref={ref} asChild={asChild} inner={inner} className={cx("sla-ticket-card", progress != null && "sla-ticket-card--gauge", className)} {...props}>
        {children}
      </LinkRoot>
    );
  },
);
TicketCard.displayName = "TicketCard";
