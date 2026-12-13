import * as React from "react";
import { cx } from "./utils";

/* ------------------------------------------------------------------ season */

/** First and last day of the Christmas season, inclusive (month 1–12). */
const SEASON = { start: { month: 12, day: 1 }, end: { month: 1, day: 6 } };

/** True from 1 December to 6 January, in the visitor's time zone. */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === SEASON.start.month) return d >= SEASON.start.day;
  if (m === SEASON.end.month) return d <= SEASON.end.day;
  return false;
}

const ForceContext = React.createContext(false);

/** Turns every Christmas decoration inside it on, whatever the date. For previews and docs. */
export function ChristmasPreview({ children }: { children?: React.ReactNode }) {
  return <ForceContext.Provider value={true}>{children}</ForceContext.Provider>;
}

/**
 * True when Christmas decorations should show: inside `<ChristmasPreview>`, or
 * in season. The date is only checked after mount, so a page prerendered out
 * of season still hydrates cleanly and the decorations simply appear.
 */
export function useChristmasActive(): boolean {
  const forced = React.useContext(ForceContext);
  const [inSeason, setInSeason] = React.useState(false);
  React.useEffect(() => {
    if (!forced) setInSeason(isChristmasSeason());
  }, [forced]);
  return forced || inSeason;
}

/** True when the visitor asked for less motion. False on the server and first paint. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

/** An id that is safe inside `url(#…)`. */
function useSvgId(prefix: string): string {
  return `${prefix}${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/* ------------------------------------------------------------- geometry */

/** One six-armed snowflake of radius 10 around (0,0), as a single stroked path. */
export const SNOWFLAKE_PATH = (() => {
  const arm: [number, number, number, number][] = [
    [0, 0, 0, -10],
    [0, -4, -2.8, -6.6],
    [0, -4, 2.8, -6.6],
    [0, -7, -2, -9],
    [0, -7, 2, -9],
  ];
  const r = (n: number) => Math.round(n * 100) / 100;
  let d = "";
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const c = Math.cos(a);
    const s = Math.sin(a);
    for (const [x1, y1, x2, y2] of arm) {
      d += `M${r(x1 * c - y1 * s)} ${r(x1 * s + y1 * c)}L${r(x2 * c - y2 * s)} ${r(x2 * s + y2 * c)}`;
    }
  }
  return d;
})();

/** Seeded PRNG (mulberry32): the same layout on the server and in the browser. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Drawn wide enough for large screens; narrower boxes crop it from the sides. */
const FROST_W = 2400;
const FROST_H = 120;

const FROST = (() => {
  const rand = rng(1225);
  const flakes: { x: number; y: number; size: number; rot: number; opacity: number }[] = [];
  const dots: { x: number; y: number; r: number; opacity: number }[] = [];

  // A wavy strip along the edge that the top row of flakes melts into.
  let edge = `M0 0H${FROST_W}V8`;
  for (let x = FROST_W; x >= 0; x -= 18) edge += `L${x} ${Math.round(5 + rand() * 9)}`;
  edge += "Z";

  // Packed row along the edge.
  for (let x = 0; x < FROST_W; x += 11 + rand() * 6) {
    flakes.push({ x, y: 4 + rand() * 18, size: 7 + rand() * 11, rot: rand() * 60, opacity: 0.9 + rand() * 0.1 });
  }
  // Hanging clusters, some deeper than others: the uneven lower edge.
  for (let cx = rand() * 80; cx < FROST_W; cx += 90 + rand() * 140) {
    const depth = 25 + rand() * 55;
    const n = 4 + Math.floor(rand() * 6);
    for (let i = 0; i < n; i++) {
      const y = 16 + rand() * depth;
      flakes.push({
        x: cx + (rand() - 0.5) * 80,
        y,
        size: Math.max(3.5, 13 - y / 9 + rand() * 4),
        rot: rand() * 60,
        opacity: Math.max(0.45, 1 - y / 140),
      });
    }
  }
  // Loose dots, mostly near the top.
  for (let i = 0; i < 260; i++) {
    const y = 8 + Math.pow(rand(), 1.7) * (FROST_H - 12);
    dots.push({ x: rand() * FROST_W, y, r: 0.8 + rand() * 1.9, opacity: Math.max(0.25, 1 - y / FROST_H) });
  }
  return { edge, flakes, dots };
})();

/* ---------------------------------------------------------- decorations */

export interface SnowCapProps extends React.SVGAttributes<SVGSVGElement> {
  /** Height in px. Defaults to 16. */
  height?: number;
  /** How far the ends are pulled in from the sides (px), to sit inside rounded corners. Defaults to 10. */
  inset?: number;
}

/** A lumpy layer of snow resting on the top edge of its `relative` parent. */
export const SnowCap = React.forwardRef<SVGSVGElement, SnowCapProps>(({ height = 16, inset = 10, className, style, ...props }, ref) => (
  <svg
    ref={ref}
    aria-hidden="true"
    viewBox="0 0 100 20"
    preserveAspectRatio="none"
    className={cx("sla-snow-cap", className)}
    style={{ left: inset, top: -height * 0.55, width: `calc(100% - ${inset * 2}px)`, height, ...style }}
    {...props}
  >
    <path className="sla-snow-shade" d="M0 15 Q0 8 6 8 Q11 2 19 6 Q25 1 33 6 Q41 3 47 7 Q55 1 63 6 Q71 2 77 7 Q85 3 91 7 Q100 6 100 14 L100 17 Q97 20 93 17 Q89 22 85 16 L17 16 Q13 21 9 16 Q3 20 0 15 Z" />
    <path className="sla-snow-fill" d="M0 13 Q0 6 6 6 Q11 0 19 4 Q25 -1 33 4 Q41 1 47 5 Q55 -1 63 4 Q71 0 77 5 Q85 1 91 5 Q100 4 100 12 L100 15 Q97 18 93 15 Q89 20 85 14 L17 14 Q13 19 9 14 Q3 18 0 13 Z" />
  </svg>
));
SnowCap.displayName = "SnowCap";

export interface SnowDriftProps extends React.SVGAttributes<SVGSVGElement> {
  /** Height in px. Defaults to 18. */
  height?: number;
  /** How far the ends are pulled in from the sides (px). Defaults to 4. */
  inset?: number;
}

/** A soft drift of snow piled against the bottom edge of its `relative` parent. */
export const SnowDrift = React.forwardRef<SVGSVGElement, SnowDriftProps>(({ height = 18, inset = 4, className, style, ...props }, ref) => (
  <svg
    ref={ref}
    aria-hidden="true"
    viewBox="0 0 100 20"
    preserveAspectRatio="none"
    className={cx("sla-snow-drift", className)}
    style={{ left: inset, bottom: -height * 0.5, width: `calc(100% - ${inset * 2}px)`, height, ...style }}
    {...props}
  >
    <path className="sla-snow-shade" d="M0 20 Q5 14 14 13 Q22 5 36 8 Q46 2 58 7 Q70 3 80 10 Q92 11 100 20 Z" />
    <path className="sla-snow-fill" d="M2 20 Q6 13 14 12 Q22 3 36 6 Q46 0 58 5 Q70 1 80 8 Q91 9 98 20 Z" />
  </svg>
));
SnowDrift.displayName = "SnowDrift";

export interface IciclesProps extends React.SVGAttributes<SVGSVGElement> {
  /** Length of the longest icicle in px. Defaults to 22. */
  height?: number;
}

/** Icicles hanging below the bottom edge of its `relative` parent. They repeat rather than stretch. */
export const Icicles = React.forwardRef<SVGSVGElement, IciclesProps>(({ height = 22, className, style, ...props }, ref) => {
  const id = useSvgId("icicles");
  return (
    <svg ref={ref} aria-hidden="true" className={cx("sla-icicles", className)} style={{ height, ...style }} {...props}>
      <defs>
        <linearGradient id={`${id}-ice`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="sla-icicles__top" />
          <stop offset="1" className="sla-icicles__tip" />
        </linearGradient>
        <pattern id={id} width="34" height={height} patternUnits="userSpaceOnUse">
          <path
            fill={`url(#${id}-ice)`}
            d={`M0 0 H34 V2 L31 2 L28.5 ${height * 0.95} L26 2 L20 2 L18 ${height * 0.5} L16 2 L10 2 L7.5 ${height * 0.75} L5 2 L2 2 L1 ${height * 0.3} L0 2 Z`}
          />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
});
Icicles.displayName = "Icicles";

export interface SantaHatGraphicProps extends React.SVGAttributes<SVGSVGElement> {
  /** Width in px. Defaults to 40. */
  size?: number;
}

/**
 * The Santa hat on its own, with no positioning: for placing by hand, such as
 * on a mascot's head. In Jazzberry Jam with a white brim, so it stays on brand.
 */
export const SantaHatGraphic = React.forwardRef<SVGSVGElement, SantaHatGraphicProps>(({ size = 40, className, ...props }, ref) => (
  <svg
    ref={ref}
    aria-hidden="true"
    viewBox="0 0 64 56"
    width={size}
    height={(size * 56) / 64}
    className={cx("sla-santa-hat__graphic", className)}
    {...props}
  >
    <path className="sla-santa-hat__body" d="M7 42 C 8 24, 20 8, 38 6 C 48 5, 56 10, 60 20 L 55 23 C 52 17, 47 15, 42 16 C 49 23, 54 32, 57 42 Z" />
    <path className="sla-santa-hat__fold" d="M42 16 C 49 23, 54 32, 57 42 L 49 42 C 48 32, 45 23, 42 16 Z" />
    <rect className="sla-snow-fill" x="3" y="38" width="58" height="13" rx="6.5" />
    <rect className="sla-snow-shade" x="3" y="45" width="58" height="6" rx="3" />
    <circle className="sla-snow-fill" cx="59" cy="23" r="6.5" />
    <circle className="sla-snow-shade" cx="60.5" cy="25" r="3.5" />
  </svg>
));
SantaHatGraphic.displayName = "SantaHatGraphic";

export type HatPosition = "top-left" | "top-right" | "top-center";

export interface SantaHatProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Which corner it sits on. Defaults to `top-right`. */
  position?: HatPosition;
  /** Width in px. Defaults to 40. */
  size?: number;
  /** Rotation in degrees. Defaults to a lean that suits the corner. */
  tilt?: number;
}

/** A Santa hat perched on a corner of its `relative` parent. */
export const SantaHat = React.forwardRef<HTMLSpanElement, SantaHatProps>(({ position = "top-right", size = 40, tilt, className, style, ...props }, ref) => {
  const lean = tilt ?? (position === "top-left" ? -18 : position === "top-right" ? 18 : 0);
  const place: React.CSSProperties =
    position === "top-left" ? { left: -size * 0.3 } : position === "top-right" ? { right: -size * 0.3 } : { left: "50%", marginLeft: -size / 2 };
  return (
    <span ref={ref} aria-hidden="true" className={cx("sla-santa-hat", className)} style={{ ...place, top: -size * 0.5, ...style }} {...props}>
      <SantaHatGraphic size={size} style={{ transform: `rotate(${lean}deg)` }} />
    </span>
  );
});
SantaHat.displayName = "SantaHat";

export interface SnowflakeProps extends React.SVGAttributes<SVGSVGElement> {
  /** Width and height in px. Defaults to 24. */
  size?: number;
}

/** A single line-drawn snowflake in the current text colour. */
export const Snowflake = React.forwardRef<SVGSVGElement, SnowflakeProps>(({ size = 24, className, ...props }, ref) => (
  <svg ref={ref} aria-hidden="true" viewBox="-11 -11 22 22" width={size} height={size} className={cx("sla-snowflake", className)} {...props}>
    <path d={SNOWFLAKE_PATH} />
  </svg>
));
Snowflake.displayName = "Snowflake";

/** White for coloured grounds; Pacific Blue for white ones. */
export type FrostTone = "light" | "pacific";

export interface FrostProps extends React.SVGAttributes<SVGSVGElement> {
  /** Defaults to `light`. */
  tone?: FrostTone;
  /** Height of the band in px. Defaults to 120. */
  height?: number;
}

/**
 * A frost border of snowflakes hanging from the top edge of its `relative`
 * parent: packed at the edge, thinning into single flakes and dots, with an
 * uneven lower edge. The layout is seeded, so it never shifts on hydration.
 */
export const Frost = React.forwardRef<SVGSVGElement, FrostProps>(({ tone = "light", height = FROST_H, className, style, ...props }, ref) => (
  <svg
    ref={ref}
    aria-hidden="true"
    viewBox={`0 0 ${FROST_W} ${FROST_H}`}
    preserveAspectRatio="xMidYMin slice"
    className={cx("sla-frost", tone === "pacific" && "sla-frost--pacific", className)}
    style={{ height, ...style }}
    {...props}
  >
    <path d={FROST.edge} fill="currentColor" />
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={1.5}>
      {FROST.flakes.map((f, i) => (
        <path
          key={i}
          d={SNOWFLAKE_PATH}
          opacity={f.opacity.toFixed(2)}
          transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.rot.toFixed(0)}) scale(${(f.size / 10).toFixed(2)})`}
        />
      ))}
    </g>
    <g fill="currentColor">
      {FROST.dots.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} opacity={d.opacity.toFixed(2)} />
      ))}
    </g>
  </svg>
));
Frost.displayName = "Frost";

export interface BaubleSpec {
  /** Horizontal position, such as "15%". */
  left: string;
  /** String length in px. */
  string: number;
  /** Ball width in px. */
  size: number;
  /** Hide on screens 640px and narrower, where it would crowd the content. */
  wideOnly?: boolean;
}

/** Two on each side, leaving the middle clear for content. The inner two drop out on phones. */
const DEFAULT_BAUBLES: BaubleSpec[] = [
  { left: "6%", string: 34, size: 40 },
  { left: "15%", string: 74, size: 50, wideOnly: true },
  { left: "82%", string: 56, size: 46, wideOnly: true },
  { left: "92%", string: 26, size: 34 },
];

export interface BaublesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Defaults to `light`. */
  tone?: FrostTone;
  /** Where each bauble hangs. */
  items?: BaubleSpec[];
}

/** Line-drawn ornaments on strings, swinging gently from the top edge of their `relative` parent. */
export const Baubles = React.forwardRef<HTMLDivElement, BaublesProps>(({ tone = "light", items = DEFAULT_BAUBLES, className, ...props }, ref) => (
  <div ref={ref} aria-hidden="true" className={cx("sla-baubles", tone === "pacific" && "sla-baubles--pacific", className)} {...props}>
    {items.map((b, i) => (
      <div
        key={i}
        className={cx("sla-bauble", b.wideOnly && "sla-bauble--wide-only")}
        style={{ left: b.left, width: b.size, marginLeft: -b.size / 2, animationDuration: `${3.2 + i * 0.7}s`, animationDelay: `${-i * 0.9}s` }}
      >
        <div className="sla-bauble__string" style={{ height: b.string }} />
        <svg viewBox="0 0 40 46" width={b.size} height={(b.size * 46) / 40}>
          <g fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
            <rect x="16" y="0.7" width="8" height="5" rx="1.2" />
            <circle cx="20" cy="25" r="18.5" />
            <path d="M3.2 19 Q20 25 36.8 19" />
            <path d="M3.2 31 Q20 37 36.8 31" />
            <path d={SNOWFLAKE_PATH} strokeWidth={1.4} transform="translate(20 25) scale(0.42)" />
          </g>
        </svg>
      </div>
    ))}
  </div>
));
Baubles.displayName = "Baubles";

/* -------------------------------------------------------------- wrapper */

export type ChristmasDecoration = "snowCap" | "snowDrift" | "icicles" | "santaHat" | "frost" | "baubles";

export interface ChristmasProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which decorations to add. */
  decorations: ChristmasDecoration[];
  /** Corner for the Santa hat. Defaults to `top-right`. */
  hat?: HatPosition;
  /** Santa hat width in px. Defaults to 40. */
  hatSize?: number;
  /** Santa hat rotation in degrees. */
  hatTilt?: number;
  /** Frost and baubles: `light` on coloured grounds, `pacific` on white. Defaults to `light`. */
  tone?: FrostTone;
  /** Full width instead of hugging the child: for headers, cards and sections. */
  block?: boolean;
}

/**
 * Dresses any element for Christmas without changing it: wrap it, and the
 * chosen decorations are laid over it. Out of season (1 December to
 * 6 January) it renders the child alone, so wrappers can stay all year.
 */
export const Christmas = React.forwardRef<HTMLDivElement, ChristmasProps>(
  ({ decorations, hat = "top-right", hatSize = 40, hatTilt, tone = "light", block, className, children, ...props }, ref) => {
    const active = useChristmasActive();
    const has = (d: ChristmasDecoration) => active && decorations.includes(d);
    return (
      <div ref={ref} className={cx("sla-christmas", block && "sla-christmas--block", className)} {...props}>
        {children}
        {has("snowCap") && <SnowCap />}
        {has("snowDrift") && <SnowDrift />}
        {has("icicles") && <Icicles />}
        {has("frost") && <Frost tone={tone} />}
        {has("baubles") && <Baubles tone={tone} />}
        {has("santaHat") && <SantaHat position={hat} size={hatSize} tilt={hatTilt} />}
      </div>
    );
  },
);
Christmas.displayName = "Christmas";
