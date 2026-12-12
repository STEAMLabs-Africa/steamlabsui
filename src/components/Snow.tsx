import * as React from "react";
import { cx } from "./utils";
import { useChristmasActive, useReducedMotion } from "./Christmas";

/* ------------------------------------------------------------- Snowfall */

type FallingFlake = { left: number; size: number; fall: number; delay: number; sway: number; opacity: number };

function makeFlakes(count: number): FallingFlake[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 3 + Math.random() * 5,
    fall: 9 + Math.random() * 9,
    delay: -Math.random() * 18,
    sway: 8 + Math.random() * 22,
    opacity: 0.55 + Math.random() * 0.45,
  }));
}

/** The bank starts at this share of its full height and grows from there. */
const BANK_START = 0.35;

export interface SnowfallProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Flakes at a time. 40–80 reads as snow; more reads as noise. Defaults to 60. */
  count?: number;
  /** Snow inside the nearest `relative` parent instead of across the whole screen. */
  contained?: boolean;
  /**
   * Let the snow land and pile up into a bank along the bottom. `true` gives a
   * 40px bank in a box and 20px across the screen (low, so it never hides
   * content); a number sets the full height in px.
   */
  gather?: boolean | number;
  /** Seconds for the bank to reach full height. Defaults to 60. */
  gatherSeconds?: number;
}

/**
 * Light falling snow that never blocks clicks. Shows during the Christmas
 * season (or inside `<ChristmasPreview>`). Flakes are placed after mount, and
 * reduced-motion visitors see no falling snow (with `gather`, a still bank).
 */
export const Snowfall = React.forwardRef<HTMLDivElement, SnowfallProps>(
  ({ count = 60, contained, gather = false, gatherSeconds = 60, className, style, ...props }, ref) => {
    const active = useChristmasActive();
    const reduced = useReducedMotion();
    const [flakes, setFlakes] = React.useState<FallingFlake[]>([]);
    React.useEffect(() => setFlakes(makeFlakes(count)), [count]);

    const bank = gather === false ? 0 : gather === true ? (contained ? 40 : 20) : gather;
    if (!active || flakes.length === 0 || (reduced && !bank)) return null;

    // Where a flake stops: just past the bottom, or in the bank, where it melts in.
    const stop = bank ? `- ${Math.round(bank * BANK_START)}px` : "+ 24px";
    const vars = { "--fall-to": contained ? `calc(100% ${stop})` : `calc(100vh ${stop})` } as React.CSSProperties;

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx("sla-snowfall", contained && "sla-snowfall--contained", className)}
        style={{ ...vars, ...style }}
        {...props}
      >
        {!reduced &&
          flakes.map((f, i) => (
            <span
              key={i}
              className={cx("sla-snowfall__column", bank > 0 && "sla-snowfall__column--land")}
              style={{ left: `${f.left}%`, animationDuration: `${f.fall}s`, animationDelay: `${f.delay}s` }}
            >
              <span
                className="sla-snowfall__flake"
                style={
                  {
                    width: f.size,
                    height: f.size,
                    opacity: f.opacity,
                    "--sway": `${f.sway}px`,
                    animationDuration: `${3 + (i % 4)}s`,
                    animationDelay: `${f.delay}s`,
                  } as React.CSSProperties
                }
              />
            </span>
          ))}
        {bank > 0 && (
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className={cx("sla-snowfall__bank", !reduced && "sla-snowfall__bank--grow")}
            style={{ height: bank, animationDuration: `${gatherSeconds}s` }}
          >
            <path className="sla-snow-shade" d="M0 40V16Q60 6 130 13T270 10T420 14T560 8T700 13T850 9T1000 14T1120 9T1200 13V40Z" />
            <path className="sla-snow-fill" d="M0 40V20Q60 10 130 17T270 14T420 18T560 12T700 17T850 13T1000 18T1120 13T1200 17V40Z" />
          </svg>
        )}
      </div>
    );
  },
);
Snowfall.displayName = "Snowfall";

/* ------------------------------------------------------------ SnowGlobe */

/** Grid cell size in px: one settled grain per cell. */
const CELL = 6;
/** Pull on falling flakes, px/s² at full tilt. */
const FALL_G = 170;
/** Air drag, 1/s: snow's slow, floaty fall, and what stops thrown snow. */
const DRAG = 1.8;
/** Settled grains slide this many cells a second. */
const SLIDE_HZ = 36;

/** The eight grid directions, clockwise from "right", in screen coordinates (y down). */
const DIRS: [number, number][] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const dir = (k: number) => DIRS[((k % 8) + 8) % 8] as [number, number];

type GlobeFlake = { x: number; y: number; vx: number; vy: number; r: number; phase: number; fromPile: boolean };

/**
 * The simulation. Flakes in the air are particles; settled snow is a coarse
 * grid that falls like sand toward whichever way is "down" right now.
 */
class Globe {
  w = 0;
  h = 0;
  cols = 0;
  rows = 0;
  grid = new Uint8Array(0);
  settled = 0;
  cap = 0;
  flakes: GlobeFlake[] = [];
  /** Gravity in screen coordinates, 0 (phone flat) to 1 (upright) long. */
  gx = 0;
  gy = 1;
  private t = 0;
  private slideClock = 0;
  private orders = new Map<number, Int32Array>();

  constructor(private snowing: number, private pileShare: number) {}

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.cols = Math.max(1, Math.ceil(w / CELL));
    this.rows = Math.max(1, Math.ceil(h / CELL));
    this.grid = new Uint8Array(this.cols * this.rows);
    this.orders.clear();
    this.cap = Math.floor(this.cols * this.rows * this.pileShare);
    this.settled = 0;
    this.flakes = [];
    // A thin, uneven layer to start with, so there is snow to play with at once.
    const base = Math.max(2, Math.round(this.rows * 0.05));
    for (let x = 0; x < this.cols; x++) {
      const height = Math.max(1, Math.round(base + Math.sin(x * 0.21) * 1.5 + Math.sin(x * 0.07 + 1) * 1.5));
      for (let k = 0; k < height && this.settled < this.cap; k++) {
        this.grid[(this.rows - 1 - k) * this.cols + x] = 1;
        this.settled++;
      }
    }
    for (let i = 0; i < this.snowing; i++) this.spawn(Math.random() * h);
  }

  /** Gravity applied to flakes: never quite zero, so snow still drifts down a phone lying flat. */
  private pull(): [number, number] {
    const m = Math.hypot(this.gx, this.gy);
    return m >= 0.3 ? [this.gx, this.gy] : [this.gx, this.gy + (0.3 - m)];
  }

  /** A new flake on the edge snow falls from; `y` places it for the first fill. */
  private spawn(y?: number) {
    const [px, py] = this.pull();
    const f: GlobeFlake = { x: Math.random() * this.w, y: -6, vx: 0, vy: 0, r: 1.4 + Math.random() * 2.2, phase: Math.random() * 10, fromPile: false };
    if (y !== undefined) f.y = y;
    else if (Math.abs(px) > Math.abs(py)) {
      f.x = px > 0 ? -6 : this.w + 6;
      f.y = Math.random() * this.h;
    } else if (py < 0) f.y = this.h + 6;
    this.flakes.push(f);
  }

  /** Cells from the "bottom" up for direction k, so each grain moves at most once a step. */
  private order(k: number): Int32Array {
    let o = this.orders.get(k);
    if (o) return o;
    const [dx, dy] = dir(k);
    const idx = Array.from({ length: this.cols * this.rows }, (_, i) => i);
    const proj = (i: number) => (i % this.cols) * dx + Math.floor(i / this.cols) * dy;
    idx.sort((a, b) => proj(b) - proj(a));
    o = Int32Array.from(idx);
    this.orders.set(k, o);
    return o;
  }

  private free(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.cols && y < this.rows && this.grid[y * this.cols + x] === 0;
  }

  /** Throw the pile into the air. `s` is the shake strength, about 0.3–1.2. */
  shake(s: number) {
    const [px, py] = this.pull();
    const m = Math.hypot(px, py) || 1;
    const share = Math.min(1, 0.45 + s * 0.55);
    for (let i = 0; i < this.grid.length; i++) {
      if (!this.grid[i] || Math.random() > share) continue;
      this.grid[i] = 0;
      this.settled--;
      // Up against gravity, and wide to the sides, so the snow fills the whole globe.
      const up = (320 + Math.random() * 760) * s;
      this.flakes.push({
        x: (i % this.cols) * CELL + CELL / 2,
        y: Math.floor(i / this.cols) * CELL + CELL / 2,
        vx: (-px / m) * up + (Math.random() - 0.5) * 1500 * s,
        vy: (-py / m) * up + (Math.random() - 0.5) * 900 * s,
        r: 1.6 + Math.random() * 2.4,
        phase: Math.random() * 10,
        fromPile: true,
      });
    }
    for (const f of this.flakes) {
      f.vx += (Math.random() - 0.5) * 700 * s;
      f.vy += (Math.random() - 0.5) * 500 * s;
    }
  }

  step(dt: number) {
    this.t += dt;
    const [px, py] = this.pull();
    const k = Math.round(Math.atan2(py, px) / (Math.PI / 4));
    const [dx, dy] = dir(k);
    const damp = Math.exp(-DRAG * dt);

    let falling = 0;
    for (let i = this.flakes.length - 1; i >= 0; i--) {
      const f = this.flakes[i] as GlobeFlake;
      f.vx += (px * FALL_G + Math.sin(this.t * 1.1 + f.phase) * 16) * dt;
      f.vy += (py * FALL_G + Math.cos(this.t * 0.8 + f.phase) * 8) * dt;
      f.vx *= damp;
      f.vy *= damp;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      // The box is the glass: bounce softly off the walls.
      if (f.x < 0) [f.x, f.vx] = [0, Math.abs(f.vx) * 0.3];
      if (f.x > this.w) [f.x, f.vx] = [this.w, -Math.abs(f.vx) * 0.3];
      if (f.y < 0 && (py >= 0 || f.fromPile)) [f.y, f.vy] = [0, Math.abs(f.vy) * 0.3];
      if (f.y > this.h) [f.y, f.vy] = [this.h, -Math.abs(f.vy) * 0.3];

      // Land when the next cell "down" is snow or the wall, and the flake is drifting, not flying.
      const cx = Math.min(this.cols - 1, Math.max(0, Math.floor(f.x / CELL)));
      const cy = Math.min(this.rows - 1, Math.max(0, Math.floor(f.y / CELL)));
      if (f.vx * px + f.vy * py >= 0 && Math.hypot(f.vx, f.vy) < 240 && !this.free(cx + dx, cy + dy)) {
        if (this.settled < this.cap || f.fromPile) {
          let sx = cx;
          let sy = cy;
          for (let n = 0; n < 4 && !this.free(sx, sy); n++) {
            sx -= dx;
            sy -= dy;
          }
          if (this.free(sx, sy)) {
            this.grid[sy * this.cols + sx] = 1;
            this.settled++;
          }
        }
        // Settled, or melted into a full pile: either way it leaves the air.
        this.flakes.splice(i, 1);
        continue;
      }
      if (!f.fromPile) falling++;
    }
    for (let n = 0; n < 2 && falling < this.snowing; n++, falling++) this.spawn();

    // Settled snow slides like sand. Flat on a table, it stays put.
    if (Math.hypot(this.gx, this.gy) < 0.2) return;
    this.slideClock += dt * SLIDE_HZ;
    const [ax, ay] = dir(k + 1);
    const [bx, by] = dir(k - 1);
    const [qx, qy] = dir(k + 2);
    while (this.slideClock >= 1) {
      this.slideClock -= 1;
      for (const i of this.order(((k % 8) + 8) % 8)) {
        if (!this.grid[i]) continue;
        const x = i % this.cols;
        const y = Math.floor(i / this.cols);
        let tx = x + dx;
        let ty = y + dy;
        if (!this.free(tx, ty)) {
          // Down-left or down-right, not every time: a slope, not water.
          if (Math.random() > 0.55) continue;
          const first = Math.random() < 0.5;
          [tx, ty] = first ? [x + ax, y + ay] : [x + bx, y + by];
          if (!this.free(tx, ty)) [tx, ty] = first ? [x + bx, y + by] : [x + ax, y + ay];
          if (!this.free(tx, ty)) {
            // Two across and one down past an empty neighbour: steep heaps slump softer.
            const s = first ? 1 : -1;
            tx = x + qx * 2 * s + dx;
            ty = y + qy * 2 * s + dy;
            if (!this.free(x + qx * s, y + qy * s) || !this.free(tx, ty)) continue;
          }
        }
        this.grid[i] = 0;
        this.grid[ty * this.cols + tx] = 1;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, snow: string, shade: string) {
    ctx.clearRect(0, 0, this.w, this.h);
    const grains = (offset: number) => {
      ctx.beginPath();
      for (let i = 0; i < this.grid.length; i++) {
        if (!this.grid[i]) continue;
        // Stable per-cell jitter so the grid never shows.
        const hsh = Math.imul(i, 2654435761) >>> 0;
        const x = (i % this.cols) * CELL + CELL / 2 + ((hsh & 255) / 255 - 0.5) * 2;
        const y = Math.floor(i / this.cols) * CELL + CELL / 2 + (((hsh >> 8) & 255) / 255 - 0.5) * 2 + offset;
        const r = CELL * 0.62 + (((hsh >> 16) & 255) / 255) * 1.4;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };
    ctx.fillStyle = shade;
    grains(1.4);
    ctx.fillStyle = snow;
    grains(0);
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    for (const f of this.flakes) {
      ctx.moveTo(f.x + f.r, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

/** Device tilt → gravity in screen coordinates (x right, y down), 0–1 long. */
export function gravityFromTilt(beta: number, gamma: number, screenAngle = 0): [number, number] {
  const b = (beta * Math.PI) / 180;
  const g = (gamma * Math.PI) / 180;
  // Portrait: tilt right sends snow right; upright sends it down.
  const x = Math.cos(b) * Math.sin(g);
  const y = Math.sin(b);
  // Into the screen's frame when the phone is held sideways.
  const a = (-screenAngle * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

type Control = "none" | "ask" | "sensors" | "button";
type PermissionAsker = { requestPermission?: () => Promise<"granted" | "denied"> };

export interface SnowGlobeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Flakes in the air at a time while it snows. Defaults to 70. */
  snowing?: number;
  /** Most of the box the settled snow may cover, 0–1. Defaults to 0.16. */
  pile?: number;
  /** Desktop button. Defaults to "Shake the snow". */
  shakeLabel?: string;
  /** iPhone button that asks for motion access. Defaults to "Tap to play with the snow". */
  allowMotionLabel?: string;
  /** Hint shown once sensors are live. Defaults to "Tilt or shake your phone". */
  tiltHint?: string;
}

/**
 * Snow that behaves like a snow globe, filling its `relative` parent (made for
 * coloured bands). Flakes settle into a real pile; on a phone, tilting slides
 * the pile and shaking throws it back into the air. iPhones need one tap to
 * allow motion access; desktops get a "Shake the snow" button. Pauses off
 * screen; still for reduced motion. Motion readings never leave the device.
 */
export const SnowGlobe = React.forwardRef<HTMLDivElement, SnowGlobeProps>(
  (
    {
      snowing = 70,
      pile = 0.16,
      shakeLabel = "Shake the snow",
      allowMotionLabel = "Tap to play with the snow",
      tiltHint = "Tilt or shake your phone",
      className,
      ...props
    },
    ref,
  ) => {
    const reduced = useReducedMotion();
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const globeRef = React.useRef<Globe | null>(null);
    const [control, setControl] = React.useState<Control>("none");
    const [hint, setHint] = React.useState(false);

    const setRoot = React.useCallback(
      (el: HTMLDivElement | null) => {
        rootRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref],
    );

    // How the visitor plays: sensors, a permission tap (iPhone), or a button.
    React.useEffect(() => {
      if (reduced) return setControl("none");
      const coarse = window.matchMedia?.("(pointer: coarse)").matches;
      const asker = typeof DeviceOrientationEvent !== "undefined" ? (DeviceOrientationEvent as unknown as PermissionAsker) : undefined;
      if (!coarse || !asker) setControl("button");
      else setControl(typeof asker.requestPermission === "function" ? "ask" : "sensors");
    }, [reduced]);

    // The simulation and its loop.
    React.useEffect(() => {
      const box = rootRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!box || !canvas || !ctx) return;

      const globe = new Globe(reduced ? 0 : snowing, pile);
      globeRef.current = globe;
      // Colours come from CSS (--background and --subtle), so they follow the tokens.
      const css = getComputedStyle(canvas);
      const snow = css.color;
      const shade = css.borderTopColor;

      const fit = () => {
        const { width, height } = box.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        globe.resize(width, height);
        globe.draw(ctx, snow, shade);
      };
      fit();
      const resizer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
      resizer?.observe(box);
      if (reduced) {
        return () => {
          resizer?.disconnect();
          globeRef.current = null;
        };
      }

      let frame = 0;
      let last = 0;
      let onScreen = true;
      const loop = (now: number) => {
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
        last = now;
        globe.step(dt);
        globe.draw(ctx, snow, shade);
        frame = requestAnimationFrame(loop);
      };
      const start = () => {
        if (frame || !onScreen || document.hidden) return;
        last = 0;
        frame = requestAnimationFrame(loop);
      };
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };
      const watcher =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(([entry]) => {
              onScreen = !!entry?.isIntersecting;
              if (onScreen) start();
              else stop();
            })
          : null;
      watcher?.observe(box);
      const onVisibility = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVisibility);
      start();
      return () => {
        stop();
        watcher?.disconnect();
        resizer?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        globeRef.current = null;
      };
    }, [reduced, snowing, pile]);

    // Tilt and shake. Listening is harmless where no sensor fires.
    React.useEffect(() => {
      if (control === "none" || control === "ask") return;
      let lastShake = 0;
      let prev: [number, number, number] | null = null;
      const onTilt = (e: DeviceOrientationEvent) => {
        const g = globeRef.current;
        if (!g || e.beta === null || e.gamma === null) return;
        const [x, y] = gravityFromTilt(e.beta, e.gamma, screen.orientation?.angle ?? 0);
        // Smooth out sensor jitter.
        g.gx = g.gx * 0.75 + x * 0.25;
        g.gy = g.gy * 0.75 + y * 0.25;
        if (control === "button") setControl("sensors");
      };
      const onMotion = (e: DeviceMotionEvent) => {
        const a = e.acceleration;
        let m: number;
        if (a && a.x !== null) {
          m = Math.hypot(a.x, a.y ?? 0, a.z ?? 0);
        } else {
          // No gravity-free reading: use how sharply the raw reading changes.
          const g = e.accelerationIncludingGravity;
          if (!g || g.x === null) return;
          const cur: [number, number, number] = [g.x, g.y ?? 0, g.z ?? 0];
          m = prev ? Math.hypot(cur[0] - prev[0], cur[1] - prev[1], cur[2] - prev[2]) : 0;
          prev = cur;
        }
        const now = performance.now();
        if (m > 13 && now - lastShake > 350) {
          lastShake = now;
          globeRef.current?.shake(Math.min(1.2, Math.max(0.35, (m - 13) / 18)));
          setHint(false);
        }
      };
      window.addEventListener("deviceorientation", onTilt);
      window.addEventListener("devicemotion", onMotion);
      return () => {
        window.removeEventListener("deviceorientation", onTilt);
        window.removeEventListener("devicemotion", onMotion);
      };
    }, [control]);

    // A short hint once sensors are live.
    React.useEffect(() => {
      if (control !== "sensors") return;
      setHint(true);
      const id = window.setTimeout(() => setHint(false), 8000);
      return () => window.clearTimeout(id);
    }, [control]);

    const askPermission = async () => {
      const orientation = DeviceOrientationEvent as unknown as PermissionAsker;
      const motion = typeof DeviceMotionEvent !== "undefined" ? (DeviceMotionEvent as unknown as PermissionAsker) : undefined;
      try {
        const [o, m] = await Promise.all([orientation.requestPermission?.() ?? "granted", motion?.requestPermission?.() ?? "granted"]);
        setControl(o === "granted" || m === "granted" ? "sensors" : "button");
      } catch {
        setControl("button");
      }
    };

    return (
      <div ref={setRoot} className={cx("sla-snow-globe", className)} {...props}>
        <canvas ref={canvasRef} aria-hidden="true" className="sla-snow-globe__canvas" />
        {control === "ask" && (
          <button type="button" className="sla-snow-globe__button" onClick={() => void askPermission()}>
            {allowMotionLabel}
          </button>
        )}
        {control === "button" && (
          <button type="button" className="sla-snow-globe__button" onClick={() => globeRef.current?.shake(1)}>
            {shakeLabel}
          </button>
        )}
        {control === "sensors" && hint && <p className="sla-snow-globe__hint">{tiltHint}</p>}
      </div>
    );
  },
);
SnowGlobe.displayName = "SnowGlobe";
