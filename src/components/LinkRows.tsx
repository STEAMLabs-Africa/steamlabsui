import * as React from "react";
import { Icon } from "./Icon";
import { cx, Slot } from "./utils";

export interface LinkRow {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** A small icon in a tile on the left. */
  icon?: React.ReactNode;
  /** A current value, badge or AvatarGroup on the right. */
  trailing?: React.ReactNode;
  href?: string;
  /** Pass a router link here instead of `href` to navigate client-side. */
  link?: React.ReactElement;
}

export interface LinkRowsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: LinkRow[];
  /** `tonal` sets each row on its own Hampton segment. */
  variant?: "plain" | "tonal";
}

/** One grouped list of drill-down rows, for a hub with more sections than cards can hold. */
export const LinkRows = React.forwardRef<HTMLUListElement, LinkRowsProps>(({ items, variant = "plain", className, ...props }, ref) => (
  <ul ref={ref} className={cx("sla-link-rows", variant === "tonal" && "sla-link-rows--tonal", className)} {...props}>
    {items.map((r, i) => {
      const inner = (
        <>
          {r.icon ? <span className="sla-link-rows__icon">{r.icon}</span> : null}
          <span className="sla-link-rows__text">
            <span className="sla-link-rows__title">{r.title}</span>
            {r.description ? <span className="sla-link-rows__description">{r.description}</span> : null}
          </span>
          {r.trailing != null ? <span className="sla-link-rows__trailing">{r.trailing}</span> : null}
          <Icon name="chevron-right" className="sla-link-rows__chevron" />
        </>
      );
      return (
        <li key={i} className="sla-link-rows__item">
          {r.link ? (
            <Slot className="sla-link-rows__row">{React.cloneElement(r.link, {}, inner)}</Slot>
          ) : (
            <a href={r.href} className="sla-link-rows__row">{inner}</a>
          )}
        </li>
      );
    })}
  </ul>
));
LinkRows.displayName = "LinkRows";
