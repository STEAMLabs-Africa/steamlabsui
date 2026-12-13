import * as React from "react";
import { cx } from "./utils";
import { SNOWFLAKE_PATH, useChristmasActive } from "./Christmas";

export interface HangingSnowflakesProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `light` (white) for coloured and dark grounds; `pacific` (Pacific Blue) for yellow and white ones. Defaults to `light`. */
  tone?: "light" | "pacific";
  /**
   * Where they hang: `start` inside the left edge (leave about 30px of left
   * padding on the parent), `center` over the middle, `after` just past the
   * right edge, for text links. Defaults to `start`.
   */
  align?: "start" | "center" | "after";
  /** Width of the larger flake in px; the other is about two thirds of it. Defaults to 14. */
  size?: number;
}

/**
 * Two snowflakes on strings of different lengths that drop down from the top
 * edge of their parent while it is hovered or has keyboard focus, with a
 * small swing, and go back up afterwards. Place it as a direct child of a
 * `position: relative` button or link. Not shown on touch screens (no
 * hover); still for reduced motion. Ignores the pointer, hidden from screen
 * readers. Renders nothing out of season.
 */
export const HangingSnowflakes = React.forwardRef<HTMLSpanElement, HangingSnowflakesProps>(
  ({ tone = "light", align = "start", size = 14, className, style, ...props }, ref) => {
    const active = useChristmasActive();
    if (!active) return null;
    const small = Math.round(size * 0.68);
    const strands = [
      { len: Math.round(size * 0.5), flake: small, delay: 0 },
      { len: Math.round(size * 1.15), flake: size, delay: 70 },
    ];
    const height = Math.max(...strands.map((s) => s.len + s.flake)) + 4;
    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cx("sla-hanging-snowflakes", `sla-hanging-snowflakes--${tone}`, `sla-hanging-snowflakes--${align}`, className)}
        style={{ height, ...style }}
        {...props}
      >
        {strands.map((s, i) => (
          <span
            key={i}
            className="sla-hanging-snowflakes__strand"
            style={{ "--hang-len": `${s.len}px`, "--hang-flake": `${s.flake}px`, "--hang-delay": `${s.delay}ms` } as React.CSSProperties}
          >
            <span className="sla-hanging-snowflakes__sway">
              <span className="sla-hanging-snowflakes__string" />
              <svg className="sla-hanging-snowflakes__flake" viewBox="-11 -11 22 22">
                <path d={SNOWFLAKE_PATH} />
                <circle r={1.6} />
              </svg>
            </span>
          </span>
        ))}
      </span>
    );
  },
);
HangingSnowflakes.displayName = "HangingSnowflakes";
