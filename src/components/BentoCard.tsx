import * as React from "react";
import { AvatarGroup } from "./Display";
import { Icon } from "./Icon";
import { cx, LinkRoot } from "./utils";

export interface BentoGroup {
  people: { name: string; src?: string | null }[];
  /** A line under the avatars ("18 people"). */
  caption?: React.ReactNode;
}

export interface BentoCardProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Up to three groups of people, drawn as the preview. Without them the preview is a sketch of nested bars. */
  groups?: BentoGroup[];
  /** Your own preview, in place of the built-in drawings. */
  preview?: React.ReactNode;
  /** Wrap your own link element, such as a router link. */
  asChild?: boolean;
}

/** A large tile with a small preview drawing on top, so the picture explains the section. */
export const BentoCard = React.forwardRef<HTMLAnchorElement, BentoCardProps>(
  ({ title, description, groups, preview, asChild, className, children, ...props }, ref) => {
    const shown = groups?.slice(0, 3) ?? [];
    const art = preview ? (
      <span className="sla-bento-card__art">{preview}</span>
    ) : shown.length ? (
      <span className="sla-bento-card__art">
        {shown.map((g, i) => (
          <span key={i} className="sla-bento-card__group">
            <span className="sla-bento-card__group-label" aria-hidden />
            <AvatarGroup people={g.people} max={3} size={22} className="sla-bento-card__avatars" />
            {g.caption ? <span className="sla-bento-card__caption">{g.caption}</span> : null}
          </span>
        ))}
      </span>
    ) : (
      <span className="sla-bento-card__art sla-bento-card__art--bars" aria-hidden>
        <span className="sla-bento-card__bar sla-bento-card__bar--lead" />
        <span className="sla-bento-card__bar sla-bento-card__bar--mid" />
        <span className="sla-bento-card__bar sla-bento-card__bar--mid" />
        <span className="sla-bento-card__bar sla-bento-card__bar--deep" />
      </span>
    );
    const inner = (
      <>
        {art}
        <span className="sla-bento-card__body">
          <span className="sla-bento-card__text">
            <span className="sla-bento-card__title">{title}</span>
            {description ? <span className="sla-bento-card__description">{description}</span> : null}
          </span>
          <span className="sla-bento-card__go">
            <Icon name="arrow-right" />
          </span>
        </span>
      </>
    );
    return (
      <LinkRoot ref={ref} asChild={asChild} inner={inner} className={cx("sla-bento-card", className)} {...props}>
        {children}
      </LinkRoot>
    );
  },
);
BentoCard.displayName = "BentoCard";
