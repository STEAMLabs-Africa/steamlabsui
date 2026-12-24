import * as React from "react";

type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values. */
export function cx(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Renders its single child element instead of a wrapper, merging props and
 * class names onto it. Lets `<Button asChild><a href="/">…</a></Button>`
 * style a link as a button.
 */
export const Slot = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }>(
  ({ children, className, ...props }, ref) => {
    if (!React.isValidElement<Record<string, unknown>>(children)) return null;
    const childProps = children.props;
    return React.cloneElement(children, {
      ...props,
      ...childProps,
      className: cx(className, childProps.className as string | undefined),
      ref,
    });
  },
);
Slot.displayName = "Slot";

/** Keeps a percentage between 0 and 100. */
export const clampPercent = (n: number): number => Math.max(0, Math.min(100, n));

export interface LinkRootProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  /** The card's content, placed inside the link. */
  inner: React.ReactNode;
}

/**
 * The root of a clickable card: an `<a>`, or with `asChild` the single child
 * element (such as a router link) with `inner` placed inside it.
 */
export const LinkRoot = React.forwardRef<HTMLAnchorElement, LinkRootProps>(({ asChild, inner, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.createElement(
      Slot,
      { ...(props as React.HTMLAttributes<HTMLElement>), ref: ref as React.Ref<HTMLElement> },
      React.cloneElement(children, {}, inner),
    );
  }
  return React.createElement("a", { ...props, ref }, inner);
});
LinkRoot.displayName = "LinkRoot";

/** Points a card's glow at the pointer by setting --glow-x and --glow-y on it. */
export function trackGlow(e: React.PointerEvent<HTMLElement>): void {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--glow-x", `${e.clientX - r.left}px`);
  el.style.setProperty("--glow-y", `${e.clientY - r.top}px`);
}
