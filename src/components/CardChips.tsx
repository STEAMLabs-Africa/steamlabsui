import * as React from "react";
import { cx } from "./utils";

export interface CardChip {
  /** The figure, shown bold ("12"). */
  value?: React.ReactNode;
  /** What the figure counts ("sections"). */
  label: React.ReactNode;
  /** `attention` turns the chip Fuel Yellow, for a count that needs action. */
  tone?: "default" | "attention";
}

export interface CardChipsProps extends React.HTMLAttributes<HTMLSpanElement> {
  items: CardChip[];
  /** Dashed outlines, for a card with nothing set up yet. */
  dashed?: boolean;
}

/** A row of small value chips that show where things stand before a card is opened. */
export const CardChips = React.forwardRef<HTMLSpanElement, CardChipsProps>(({ items, dashed, className, ...props }, ref) => (
  <span ref={ref} className={cx("sla-card-chips", dashed && "sla-card-chips--dashed", className)} {...props}>
    {items.map((c, i) => (
      <span key={i} className={cx("sla-card-chips__chip", c.tone === "attention" && "sla-card-chips__chip--attention")}>
        {c.value != null ? <><b className="sla-card-chips__value">{c.value}</b>{" "}</> : null}
        {c.label}
      </span>
    ))}
  </span>
));
CardChips.displayName = "CardChips";
