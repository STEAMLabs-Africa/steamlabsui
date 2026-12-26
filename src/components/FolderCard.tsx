import * as React from "react";
import { CardChips } from "./CardChips";
import type { CardChip } from "./CardChips";
import { Icon } from "./Icon";
import { cx, LinkRoot } from "./utils";

export interface FolderCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The words on the folder's tab ("12 inside"). */
  tab?: React.ReactNode;
  /** Value chips on a page that slides out on hover or focus. On touch screens the page stays out. */
  chips?: CardChip[];
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/** A card drawn as a folder. It opens on hover and focus, hinting that there is content inside. */
export const FolderCard = React.forwardRef<HTMLAnchorElement, FolderCardProps>(
  ({ title, description, tab, chips, asChild, className, children, ...props }, ref) => {
    const hasChips = Boolean(chips?.length);
    const inner = (
      <>
        <span className="sla-folder-card__tab">{tab}</span>
        <span className="sla-folder-card__back" aria-hidden />
        <span className="sla-folder-card__sheet sla-folder-card__sheet--back" aria-hidden />
        <span className="sla-folder-card__sheet" aria-hidden={hasChips ? undefined : true}>
          {hasChips ? <CardChips items={chips!} /> : null}
        </span>
        <span className="sla-folder-card__front">
          <span className="sla-folder-card__text">
            <span className="sla-folder-card__title">{title}</span>
            {description ? <span className="sla-folder-card__description">{description}</span> : null}
          </span>
          <Icon name="chevron-right" size={20} className="sla-folder-card__arrow" />
        </span>
      </>
    );
    return (
      <LinkRoot ref={ref} asChild={asChild} inner={inner} className={cx("sla-folder-card", hasChips && "sla-folder-card--sheet", className)} {...props}>
        {children}
      </LinkRoot>
    );
  },
);
FolderCard.displayName = "FolderCard";
