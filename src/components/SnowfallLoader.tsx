import * as React from "react";
import { cx } from "./utils";
import { FADE_IN, FADE_OUT, audioContextClass, isJingleOn, rampGain, setJingleOn } from "./sound";
import { useReducedMotion } from "./Christmas";

/* ------------------------------------------------------------ timeline */

/** Seconds. The snow thickens over RAMP, the page takes over during PEAK, the last flakes leave in TAIL. */
const RAMP_FROM = 0.3, RAMP = 2.2, PEAK = 0.7, TAIL = 1.2;
/** Seconds the loading screen shows for reduced-motion visitors before it fades. */
const STILL = 1.2;
/** Flakes per CSS pixel at the thickest point, and the most flakes ever drawn. */
const DENSITY = 0.19, MAX_FLAKES = 240000, MAX_FLAKES_SMALL = 45000;
/** The simulation was tuned on a box this tall; speeds scale with the real height. */
const TUNED_HEIGHT = 560;
/** Most pixels the snow picture may have, so very large screens stay fast. */
const MAX_PIXELS = 4_200_000;
/** The flakes' sideways sway reads a sine from this table, which is far cheaper than working one out per flake. */
const SINES = new Float32Array(1024).map((_, i) => Math.sin((i / 1024) * Math.PI * 2));
const TO_SINE = 1024 / (Math.PI * 2);

const smooth = (p: number) => {
  p = Math.min(1, Math.max(0, p));
  return p * p * (3 - 2 * p);
};

/* --------------------------------------------------------------- snow */

interface SnowHandlers {
  /** The snow is at its thickest: the page may take over behind it. */
  onPeak: () => void;
  /** The snow has started to thin. */
  onThin: () => void;
  /** The last flake has gone. */
  onDone: () => void;
}

/**
 * Tiny flakes fall in over the top edge and multiply into thick snow, then
 * thin out. Every flake is written straight into the picture's pixels, which
 * keeps tens of thousands of them cheap. Returns a function that stops it.
 */
function runSnow(canvas: HTMLCanvasElement, handlers: SnowHandlers): () => void {
  const ctx = canvas.getContext("2d");
  const box = canvas.getBoundingClientRect();
  const W = box.width, H = box.height;
  if (!ctx || W < 1 || H < 1) {
    handlers.onPeak(); handlers.onThin(); handlers.onDone();
    return () => {};
  }

  // Picture size: the screen's own pixels, unless that would be too many to fill every frame.
  const res = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (W * H)));
  const PW = Math.max(1, Math.round(W * res)), PH = Math.max(1, Math.round(H * res));
  canvas.width = PW; canvas.height = PH;
  const image = ctx.createImageData(PW, PH), pix = new Uint32Array(image.data.buffer);

  // Enough flakes for the same thickness on any screen. Flakes never grow: past the cap,
  // a very large screen gets slightly thinner snow instead.
  const want = W * H * DENSITY, full = Math.min(want, W < 768 ? MAX_FLAKES_SMALL : MAX_FLAKES);
  const speed = H / TUNED_HEIGHT;
  const max = Math.ceil(full * 1.5), peakRate = full * 0.76;
  // d is depth: nearer flakes are a touch bigger, brighter and faster.
  const X = new Float32Array(max), Y = new Float32Array(max), VY = new Float32Array(max), D = new Float32Array(max), PHASE = new Float32Array(max);

  // Snow colour comes from the canvas's CSS `color`.
  const rgb = (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ["255", "255", "255"]).map(Number);
  const [red = 255, green = 255, blue = 255] = rgb;
  const colour = ((blue & 255) << 16) | ((green & 255) << 8) | (red & 255);
  const flakeSize = (level: number) => Math.max(1, Math.round((level + 1) * res));
  const sizes = [flakeSize(0), flakeSize(1), flakeSize(2)] as const;

  let n = 0, owed = 0, t = 0, peakAt = -1, thinAt = -1, raf = 0, stopped = false;
  const started = performance.now();

  const frame = (now: number) => {
    if (stopped) return;
    const clock = (now - started) / 1000, gap = Math.min(1, Math.max(0, clock - t));
    // A slow frame is made up in several small steps, so the snowfall keeps its pace on any device.
    const steps = Math.max(1, Math.min(12, Math.ceil(gap / 0.04))), dt = gap / steps, t0 = t;
    for (let step = 1; step <= steps; step++) {
      t = t0 + dt * step;
      const hard = thinAt >= 0 ? Math.max(0, 1 - (t - thinAt) / 0.35) : 0.04 + 0.96 * smooth((t - RAMP_FROM) / RAMP);
      owed += dt * (20 + peakRate * Math.pow(hard, 1.7));
      for (; owed >= 1; owed--) {
        if (n >= max) continue;
        const d = Math.random();
        // Over the top edge; the band starts left of the screen because the breeze carries flakes right.
        X[n] = Math.random() * (W + 0.5 * H) - 0.5 * H; Y[n] = -4 - Math.random() * 40;
        VY[n] = (240 + 265 * d + Math.random() * 50) * speed; D[n] = d; PHASE[n] = Math.random() * 6.3;
        n++;
      }
      // A soft breeze that comes and goes; what is left falls out faster once the snow stops.
      const wind = (50 + 25 * Math.sin(t * 0.6) + 14 * Math.sin(t * 1.7 + 1.3)) * speed;
      const fast = thinAt >= 0 ? 1 + Math.min(1, (t - thinAt) / 0.3) * 2 : 1;
      for (let k = n - 1; k >= 0; k--) {
        const d = D[k]!;
        const y = (Y[k] = Y[k]! + VY[k]! * fast * dt);
        const x = (X[k] = X[k]! + (wind * (0.6 + 0.5 * d) + SINES[((t * (1.2 + d) + PHASE[k]!) * TO_SINE) & 1023]! * (22 - 12 * d)) * dt);
        if (y > H + 4 || x > W + 4) {
          n--; X[k] = X[n]!; Y[k] = Y[n]!; VY[k] = VY[n]!; D[k] = D[n]!; PHASE[k] = PHASE[n]!;
        }
      }
    }
    t = clock;

    if (peakAt < 0 && ((t >= RAMP_FROM + RAMP && n > full * 0.92) || t > RAMP_FROM + RAMP + 1.2)) {
      peakAt = t;
      handlers.onPeak();
    }
    if (peakAt >= 0 && thinAt < 0 && t >= peakAt + PEAK) {
      thinAt = t;
      handlers.onThin();
    }

    // As the snow stops, the last flakes also fade, so the tail is short.
    const fade = thinAt < 0 ? 1 : Math.max(0, 1 - Math.max(0, t - thinAt - 0.35) / (TAIL - 0.35));
    const shade = (alpha: number) => ((Math.round(alpha * fade) << 24) | colour) >>> 0;
    const shades = [shade(0xb3), shade(0xd9), shade(0xf2)] as const;
    pix.fill(0);
    for (let k = 0; k < n; k++) {
      const d = D[k]!, level = d < 0.4 ? 0 : d < 0.8 ? 1 : 2, size = sizes[level], px = shades[level];
      const x0 = Math.floor(X[k]! * res - size / 2 + 0.5), y0 = Math.floor(Y[k]! * res - size / 2 + 0.5);
      if (x0 < 0 || y0 < 0 || x0 + size > PW || y0 + size > PH) continue;
      // The larger flakes have their corners left out, so they read as round.
      const round = size >= 3, last = size - 1;
      for (let yy = 0; yy < size; yy++) {
        const row = (y0 + yy) * PW + x0, edge = round && (yy === 0 || yy === last);
        for (let xx = edge ? 1 : 0, end = edge ? last : size; xx < end; xx++) pix[row + xx] = px;
      }
    }
    ctx.putImageData(image, 0, 0);

    if (thinAt >= 0 && (n === 0 || t > thinAt + TAIL)) {
      ctx.clearRect(0, 0, PW, PH);
      handlers.onDone();
      return;
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
  };
}

/* -------------------------------------------------------------- sound */

interface Jingle {
  /** Start from this many seconds into the loader, fading in. Silent if the browser has not allowed sound yet. */
  play: (from: number) => void;
  /** Fade out and pause. It can be played again. */
  stop: () => void;
  /** Fade out, then free the audio for good. */
  release: () => void;
}

/** At the very start the fade in only takes the click off the first note. */
const FADE_IN_START = 0.12;
/** The recording's last seconds fade gently to nothing, so it never ends on a cut. */
const CLIP_TAIL = 2.2;

/**
 * Sleigh bells made in the browser, with no audio file: a shake of high,
 * slightly out-of-tune tones on a steady beat, then a rising chime at `chimeAt`.
 * `level` is the overall loudness, 0 to 1.
 */
function bellsJingle(chimeAt: number, level: number): Jingle {
  let audio: AudioContext | null = null;
  let master: GainNode | null = null;
  let timers: number[] = [];
  const ring = (out: GainNode, freqs: number[], dur: number, vol: number, delay = 0) => {
    if (!audio) return;
    const t0 = audio.currentTime + delay;
    for (const f of freqs) {
      const o = audio.createOscillator(), g = audio.createGain(), d = dur * (0.7 + Math.random() * 0.3);
      o.type = "sine"; o.frequency.value = f * (0.985 + Math.random() * 0.03);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol / freqs.length, t0 + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g).connect(out); o.start(t0); o.stop(t0 + d + 0.02);
    }
  };
  // Fades whatever is ringing out, then closes its audio context.
  const stop = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
    const ctx = audio, out = master;
    audio = null; master = null;
    if (!ctx) return;
    if (out && ctx.state === "running") {
      rampGain(ctx, out, 0, FADE_OUT);
      window.setTimeout(() => void ctx.close().catch(() => {}), FADE_OUT * 1000 + 60);
    } else {
      void ctx.close().catch(() => {});
    }
  };
  return {
    stop,
    release: stop,
    play: (from) => {
      stop();
      const Ctx = audioContextClass();
      if (!Ctx) return;
      const ctx = (audio = new Ctx());
      const out = (master = ctx.createGain());
      out.gain.setValueAtTime(0, ctx.currentTime);
      out.gain.linearRampToValueAtTime(level, ctx.currentTime + (from < 0.05 ? FADE_IN_START : FADE_IN));
      out.connect(ctx.destination);
      void ctx.resume().catch(() => {});
      const bells = [2637, 3136, 3951, 4699, 5588, 6645];
      const later = (at: number, fn: () => void) => {
        if (at >= from) timers.push(window.setTimeout(() => ctx.state === "running" && fn(), (at - from) * 1000));
      };
      for (let at = 0.35, beat = 0; at < chimeAt; beat++, at += beat % 4 === 3 ? 0.16 : 0.3) {
        const vol = (0.1 + 0.12 * Math.min(1, at / chimeAt)) * (beat % 2 ? 0.7 : 1);
        later(at, () => { ring(out, bells, 0.2, vol); ring(out, bells, 0.16, vol * 0.6, 0.07); });
      }
      later(chimeAt, () => [1047, 1319, 1568, 2093, 2637].forEach((f, i) => ring(out, [f, f * 2.01], 1.3, 0.16, i * 0.07)));
    },
  };
}

/**
 * A recording, played from the start of the loader at `volume` (0 to 1). It
 * fades in when it starts and fades out whenever it stops, instead of
 * cutting off. `load` gives its URL; if the recording cannot be loaded or
 * played, `fallback` takes over.
 *
 * The sound goes through the Web Audio mixer, because Safari on iPhone
 * ignores an audio element's own volume: without the mixer the fades and the
 * lower level would do nothing there.
 */
function clipJingle(load: () => Promise<string>, fallback: Jingle, volume: number): Jingle {
  let clip: HTMLAudioElement | null = null;
  let ctx: AudioContext | null = null;
  let gain: GainNode | null = null;
  let failed = false, turn = 0, pauseTimer = 0, fadeTimer = 0;
  // Fetched once, up front, so the sound is ready the moment it is wanted.
  const ready = load().then(
    (src) => new Promise<void>((resolve) => {
      const audio = new Audio();
      audio.preload = "auto";
      audio.addEventListener("canplaythrough", () => resolve(), { once: true });
      audio.addEventListener("error", () => { failed = true; resolve(); }, { once: true });
      audio.src = src;
      clip = audio;
    }),
    () => { failed = true; },
  );
  // Joins the clip to the mixer the first time it plays. An element can only
  // be joined once, so the context lives until release().
  const route = (audio: HTMLAudioElement) => {
    if (ctx || gain) return;
    const Ctx = audioContextClass();
    try {
      if (!Ctx) throw new Error("no Web Audio");
      const c = new Ctx();
      const g = c.createGain();
      g.gain.value = 0;
      c.createMediaElementSource(audio).connect(g).connect(c.destination);
      ctx = c; gain = g;
    } catch {
      // No mixer: fall back to the element's own volume (ignored on iPhones).
      audio.volume = 0;
    }
  };
  // Without the mixer, steps the element's volume instead.
  const stepVolume = (audio: HTMLAudioElement, to: number, secs: number) => {
    window.clearInterval(fadeTimer);
    const from = audio.volume, steps = Math.max(1, Math.round(secs * 30));
    let n = 0;
    fadeTimer = window.setInterval(() => {
      n++;
      audio.volume = Math.min(1, Math.max(0, from + ((to - from) * n) / steps));
      if (n >= steps) window.clearInterval(fadeTimer);
    }, (secs * 1000) / steps);
  };
  const fade = (audio: HTMLAudioElement, to: number, secs: number) => {
    if (ctx && gain) rampGain(ctx, gain, to, secs);
    else stepVolume(audio, to, secs);
  };
  const stop = () => {
    turn++;
    window.clearTimeout(pauseTimer);
    fallback.stop();
    const audio = clip;
    if (!audio || audio.paused) return;
    fade(audio, 0, FADE_OUT);
    pauseTimer = window.setTimeout(() => audio.pause(), FADE_OUT * 1000 + 40);
  };
  return {
    stop,
    release: () => {
      stop();
      fallback.release();
      const c = ctx;
      if (c) window.setTimeout(() => void c.close().catch(() => {}), FADE_OUT * 1000 + 120);
    },
    play: (from) => {
      const mine = ++turn, asked = performance.now();
      window.clearTimeout(pauseTimer);
      void ready.then(() => {
        if (mine !== turn) return;
        const at = from + (performance.now() - asked) / 1000;
        const audio = clip;
        if (failed || !audio) return fallback.play(at);
        if (Number.isFinite(audio.duration) && at >= audio.duration) return;
        route(audio);
        void ctx?.resume().catch(() => {});
        // Still sounding from a fade out that was cut short: carry on from
        // here and fade back up. Otherwise start where the loader is.
        if (audio.paused) {
          audio.currentTime = at;
          if (ctx && gain) gain.gain.setValueAtTime(0, ctx.currentTime);
          else audio.volume = 0;
        }
        const fadeIn = from < 0.05 ? FADE_IN_START : FADE_IN;
        fade(audio, volume, fadeIn);
        // A long, gentle fade over the end of the recording.
        if (ctx && gain && Number.isFinite(audio.duration)) {
          const left = audio.duration - at;
          if (left > CLIP_TAIL + fadeIn) {
            const t = ctx.currentTime + left - CLIP_TAIL;
            gain.gain.setValueAtTime(volume, t);
            gain.gain.linearRampToValueAtTime(0, t + CLIP_TAIL);
          } else {
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + Math.max(0.1, left));
          }
        }
        // NotAllowedError means the visitor has not interacted yet: stay silent.
        audio.play().catch((error: unknown) => {
          if (mine !== turn || (error as { name?: string } | null)?.name !== "NotSupportedError") return;
          failed = true;
          fallback.play(from + (performance.now() - asked) / 1000);
        });
      });
    },
  };
}

/* ------------------------------------------------------------ baubles */

/** One arm of a snowflake, repeated around the centre. Points are in a -50..50 box, arm pointing up. */
function flakePath(segments: number[][], arms = 6, offset = 0): string {
  let d = "";
  for (let k = 0; k < arms; k++) {
    const a = offset + (k * 2 * Math.PI) / arms, c = Math.cos(a), s = Math.sin(a);
    for (const [x1 = 0, y1 = 0, x2 = 0, y2 = 0] of segments) {
      d += `M${(x1 * c - y1 * s).toFixed(1)} ${(x1 * s + y1 * c).toFixed(1)}L${(x2 * c - y2 * s).toFixed(1)} ${(x2 * s + y2 * c).toFixed(1)}`;
    }
  }
  return d;
}
const FLAKES = [
  flakePath([[0, 0, 0, -46], [0, -22, -10, -32], [0, -22, 10, -32], [0, -34, -8, -42], [0, -34, 8, -42]]),
  flakePath([[0, -10, 0, -44], [0, -28, -11, -38], [0, -28, 11, -38], [0, -10, 8.7, -5]]),
  flakePath([[0, 0, 0, -44], [0, -30, -7, -37], [0, -30, 7, -37]]) + flakePath([[0, 0, 0, -24], [0, -24, -5, -29], [0, -24, 5, -29]], 6, Math.PI / 6),
];
/** A cluster of baubles: [x in a 260-wide strip, string length, radius, snowflake design]. */
type Hanging = [number, number, number, number][];
const HANGING_LEFT: Hanging = [[62, 96, 30, 0], [132, 44, 19, 2], [196, 122, 23, 1]];
const HANGING_RIGHT: Hanging = [[202, 110, 32, 1], [136, 50, 20, 0], [72, 132, 22, 2]];

/**
 * Three baubles hanging in each top corner. Each cluster keeps its drawn size
 * on any screen and only shrinks where the screen is too narrow for both.
 */
function HangingBaubles() {
  return (
    <>
      {([["left", HANGING_LEFT], ["right", HANGING_RIGHT]] as const).map(([side, cluster]) => (
        <svg
          key={side}
          className={cx("sla-snowfall-loader__baubles", `sla-snowfall-loader__baubles--${side}`)}
          viewBox="0 0 260 240"
          aria-hidden="true"
        >
          {cluster.map(([x, length, r, design]) => {
            const cy = length + r + 7, scale = (r - 7) / 50;
            return (
              <g key={x}>
                <path d={`M${x} 0V${length}`} strokeWidth={1} />
                <rect x={x - 4} y={length} width={8} height={7} rx={1.5} strokeWidth={1.3} />
                <circle cx={x} cy={cy} r={r} strokeWidth={1.5} />
                <circle cx={x} cy={cy} r={r - 4} strokeWidth={0.9} strokeDasharray="1 4" />
                <path d={FLAKES[design]} transform={`translate(${x} ${cy}) scale(${scale.toFixed(3)})`} strokeWidth={1.4 / scale} />
              </g>
            );
          })}
        </svg>
      ))}
    </>
  );
}

/* ------------------------------------------------------------- loader */

type Phase = "fall" | "reveal" | "thin" | "done";

export interface SnowfallLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What sits in the middle of the loading screen, usually a logo. */
  children?: React.ReactNode;
  /** Cover the nearest `relative` parent instead of the whole screen. */
  contained?: boolean;
  /** Line-drawn baubles hanging from the top. Defaults to true. */
  baubles?: boolean;
  /** Fuel Yellow glow on the centre content at the thickest point. Defaults to true. */
  glow?: boolean;
  /**
   * `true` plays the built-in sleigh-bell recording; `"bells"` plays bells made
   * in the browser, with no audio file; any other string is the URL of your own
   * recording; `false` is silent and hides the bell button. If a recording
   * cannot be played, the generated bells take over. Defaults to true.
   */
  sound?: boolean | "bells" | (string & {});
  /** Loudness of the jingle, 0 to 1. Defaults to 0.3, so it sits behind the page. */
  volume?: number;
  /** Labels for the bell button. */
  soundOnLabel?: string;
  soundOffLabel?: string;
  /** The snow is at its thickest and the loading screen starts fading: show the page behind it. */
  onReveal?: () => void;
  /** The last flake has gone. The loader renders nothing after this. */
  onDone?: () => void;
}

/**
 * A Christmas loading screen. Tiny snowflakes fall in from the top and
 * multiply into thick snow (never fully white); at the thickest point the
 * centre content glows and the screen cross-fades to the page behind, then
 * the snow thins out. About 5.5 seconds. Reduced-motion visitors get a plain
 * fade and no sound. It shows whatever the date: mount it only in season.
 */
export const SnowfallLoader = React.forwardRef<HTMLDivElement, SnowfallLoaderProps>(
  (
    {
      children, contained, baubles = true, glow = true, sound = true, volume = 0.3,
      soundOnLabel = "Turn jingle sound on", soundOffLabel = "Turn jingle sound off",
      onReveal, onDone, className, ...props
    },
    ref,
  ) => {
    const reduced = useReducedMotion();
    const [phase, setPhase] = React.useState<Phase>("fall");
    const [mounted, setMounted] = React.useState(false);
    const [muted, setMuted] = React.useState(false);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const jingle = React.useRef<Jingle | null>(null);
    const startedAt = React.useRef(0);
    const callbacks = React.useRef({ onReveal, onDone });
    callbacks.current = { onReveal, onDone };

    React.useEffect(() => {
      setMounted(true);
      const wasMuted = !isJingleOn();
      setMuted(wasMuted);
      startedAt.current = performance.now();

      const reveal = () => { setPhase("reveal"); callbacks.current.onReveal?.(); };
      const finish = () => { setPhase("done"); callbacks.current.onDone?.(); };

      // Reduced motion: no snow and no sound, just the screen, then a plain fade.
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        const a = window.setTimeout(reveal, STILL * 1000);
        const b = window.setTimeout(finish, (STILL + PEAK) * 1000);
        return () => { window.clearTimeout(a); window.clearTimeout(b); };
      }

      if (sound) {
        const level = Math.min(1, Math.max(0, volume));
        // The generated bells are a little brighter than the recording, so they sit slightly lower.
        const bells = bellsJingle(RAMP_FROM + RAMP + 0.75, level * 0.83);
        jingle.current =
          sound === "bells" ? bells
          : typeof sound === "string" ? clipJingle(() => Promise.resolve(sound), bells, level)
          : clipJingle(() => import("../sounds/jingle.generated").then((m) => m.jingleUrl), bells, level);
        if (!wasMuted) jingle.current.play(0);
      }
      const stop = canvasRef.current
        ? runSnow(canvasRef.current, { onPeak: reveal, onThin: () => setPhase("thin"), onDone: finish })
        : (finish(), () => {});
      return () => {
        stop();
        // Fades out rather than cutting off, even though the loader is gone.
        jingle.current?.release();
        jingle.current = null;
      };
      // Runs once: the loader plays through from mount.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const toggleSound = () => {
      const next = !muted;
      setMuted(next);
      // Shared with every <ChristmasMusicButton>, so the choice holds site-wide.
      setJingleOn(!next);
      // Turning it on joins the jingle where the loader is now.
      if (next) jingle.current?.stop();
      else jingle.current?.play((performance.now() - startedAt.current) / 1000);
    };

    if (phase === "done") return null;
    return (
      <div
        ref={ref}
        role="status"
        aria-busy={phase === "fall"}
        className={cx(
          "sla-snowfall-loader",
          contained && "sla-snowfall-loader--contained",
          phase !== "fall" && "sla-snowfall-loader--reveal",
          phase === "thin" && "sla-snowfall-loader--thin",
          className,
        )}
        {...props}
      >
        <div className="sla-snowfall-loader__panel">
          {baubles && <HangingBaubles />}
          <div className={cx("sla-snowfall-loader__content", glow && "sla-snowfall-loader__content--glow")}>{children}</div>
        </div>
        <canvas ref={canvasRef} aria-hidden="true" className="sla-snowfall-loader__canvas" />
        {mounted && sound && !reduced && phase !== "thin" && (
          <button
            type="button"
            className={cx("sla-snowfall-loader__sound", muted && "sla-snowfall-loader__sound--off")}
            aria-pressed={!muted}
            aria-label={muted ? soundOnLabel : soundOffLabel}
            onClick={toggleSound}
          >
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
              <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" />
              <path d="M10 20a2 2 0 0 0 4 0" />
              {muted && <path d="M4 4l16 16" />}
            </svg>
          </button>
        )}
      </div>
    );
  },
);
SnowfallLoader.displayName = "SnowfallLoader";
