import * as React from "react";
import { cx } from "./utils";
import { useChristmasActive, useReducedMotion } from "./Christmas";
import { FADE_OUT, audioContextClass, rampGain, setJingleOn, useJingleOn } from "./sound";

/** Seconds the music takes to rise to its level when it starts or comes back. */
const MUSIC_FADE_IN = 1.5;

interface Player {
  start: () => void;
  stop: () => void;
  release: () => void;
}

/**
 * A looping track at `volume`, through the Web Audio mixer so the level and
 * fades also work on iPhones. When the browser does not allow sound yet, it
 * waits for the visitor's first tap, click or key press and starts then.
 */
function loopPlayer(src: string, volume: number): Player {
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "auto";
  audio.src = src;
  let ctx: AudioContext | null = null;
  let gain: GainNode | null = null;
  let wanted = false, pauseTimer = 0, waiting = false;

  const route = () => {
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
      audio.volume = volume; // no mixer: the element's own volume (ignored on iPhones)
    }
  };

  const onFirstGesture = () => {
    waiting = false;
    removeGesture();
    if (wanted) start();
  };
  const removeGesture = () => {
    for (const type of ["pointerdown", "keydown", "touchend"] as const) document.removeEventListener(type, onFirstGesture, true);
  };
  const waitForGesture = () => {
    if (waiting) return;
    waiting = true;
    for (const type of ["pointerdown", "keydown", "touchend"] as const) document.addEventListener(type, onFirstGesture, true);
  };

  function start() {
    wanted = true;
    window.clearTimeout(pauseTimer);
    route();
    void ctx?.resume().catch(() => {});
    if (audio.paused && ctx && gain) gain.gain.setValueAtTime(0, ctx.currentTime);
    if (ctx && gain) rampGain(ctx, gain, volume, MUSIC_FADE_IN);
    audio.play().then(
      () => {
        // A context that stays suspended is silent: wait for a gesture to wake it.
        if (ctx && ctx.state !== "running") waitForGesture();
      },
      (error: unknown) => {
        if ((error as { name?: string } | null)?.name === "NotAllowedError") waitForGesture();
      },
    );
  }

  function stop() {
    wanted = false;
    window.clearTimeout(pauseTimer);
    if (audio.paused) return;
    if (ctx && gain) rampGain(ctx, gain, 0, FADE_OUT);
    pauseTimer = window.setTimeout(() => audio.pause(), FADE_OUT * 1000 + 40);
  }

  return {
    start,
    stop,
    release: () => {
      stop();
      removeGesture();
      const c = ctx;
      window.setTimeout(() => {
        audio.removeAttribute("src");
        audio.load();
        void c?.close().catch(() => {});
      }, FADE_OUT * 1000 + 120);
    },
  };
}

export interface ChristmasMusicProps {
  /** URL of the track to loop, such as `steamlabsui/sounds/jingle-loop.mp3`. */
  src: string;
  /** Loudness, 0 to 1. Defaults to 0.1, so it stays in the background. */
  volume?: number;
  /** Fade out and wait, for example while `SnowfallLoader` plays its own jingle. */
  paused?: boolean;
}

/**
 * Quiet Christmas music that loops behind the page. Mount it once, near the
 * root, with a `ChristmasMusicButton` somewhere always visible so visitors
 * can turn it off. It fades in and out rather than starting or stopping
 * dead, and follows the same on/off choice as the loader's bell. If the
 * browser does not allow sound yet, it starts on the visitor's first tap,
 * click or key press. Silent for reduced motion. Renders nothing; plays only
 * in season.
 */
export function ChristmasMusic({ src, volume = 0.1, paused = false }: ChristmasMusicProps) {
  const active = useChristmasActive();
  const reduced = useReducedMotion();
  const on = useJingleOn();
  const player = React.useRef<Player | null>(null);
  const level = Math.min(1, Math.max(0, volume));

  React.useEffect(() => {
    if (!active || reduced) return;
    const p = loopPlayer(src, level);
    player.current = p;
    return () => {
      p.release();
      player.current = null;
    };
  }, [active, reduced, src, level]);

  React.useEffect(() => {
    const p = player.current;
    if (!p) return;
    if (on && !paused) p.start();
    else p.stop();
  }, [on, paused, active, reduced, src, level]);

  return null;
}

export interface ChristmasMusicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Label while the music is off. Defaults to "Turn Christmas music on". */
  onLabel?: string;
  /** Label while the music is on. Defaults to "Turn Christmas music off". */
  offLabel?: string;
}

/**
 * The on/off bell for `ChristmasMusic` and the loader's jingle: one choice,
 * remembered on this device. Round, 40px, in the current text colour. Renders
 * nothing out of season or for reduced motion, when there is no sound.
 */
export const ChristmasMusicButton = React.forwardRef<HTMLButtonElement, ChristmasMusicButtonProps>(
  ({ onLabel = "Turn Christmas music on", offLabel = "Turn Christmas music off", className, onClick, ...props }, ref) => {
    const active = useChristmasActive();
    const reduced = useReducedMotion();
    const on = useJingleOn();
    if (!active || reduced) return null;
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        aria-label={on ? offLabel : onLabel}
        title={on ? offLabel : onLabel}
        className={cx("sla-music-button", !on && "sla-music-button--off", className)}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setJingleOn(!on);
        }}
        {...props}
      >
        <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" />
          <path d="M10 20a2 2 0 0 0 4 0" />
          {!on && <path d="M4 4l16 16" />}
        </svg>
      </button>
    );
  },
);
ChristmasMusicButton.displayName = "ChristmasMusicButton";
