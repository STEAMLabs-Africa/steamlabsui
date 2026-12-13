import * as React from "react";
import { cx } from "./utils";
import { Baubles, Frost, useChristmasActive } from "./Christmas";
import { SnowGlobe } from "./Snow";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

/** The next Christmas Day at midnight, in the visitor's time zone. */
export function nextChristmas(now: Date = new Date()): Date {
  const thisYear = new Date(now.getFullYear(), 11, 25);
  return now < thisYear ? thisYear : new Date(now.getFullYear() + 1, 11, 25);
}

/** It is Christmas from 25 December until the season ends in January. */
function isChristmasTime(now: Date): boolean {
  return (now.getMonth() === 11 && now.getDate() >= 25) || now.getMonth() === 0;
}

function until(target: Date, now: Date): Remaining {
  const total = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function Unit({ value, label }: { value: number | null; label: string }) {
  return (
    <div className="sla-countdown__unit">
      <span className="sla-countdown__value">{value === null ? "–" : String(value).padStart(2, "0")}</span>
      <span className="sla-countdown__label">{label}</span>
    </div>
  );
}

export interface ChristmasCountdownProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** `auto` follows the date; the other two pin a state, for previews. Defaults to `auto`. */
  mode?: "auto" | "countdown" | "merry";
  /** Band colour, all brand: Clover Green (`ink`), Jazzberry Jam or Pacific Blue. Defaults to `ink`. */
  tone?: "ink" | "jazzberry" | "pacific";
  /** Snow that settles and can be tilted and shaken. Defaults to true. */
  snowGlobe?: boolean;
  /** Wording, in English by default. Pass translations here. */
  labels?: Partial<ChristmasCountdownLabels>;
}

export interface ChristmasCountdownLabels {
  title: string;
  description: string;
  merryTitle: string;
  merryDescription: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  shake: string;
  allowMotion: string;
  tiltHint: string;
}

const DEFAULT_LABELS: ChristmasCountdownLabels = {
  title: "Christmas is coming!",
  description: "Counting down with every learner, educator and partner.",
  merryTitle: "Merry Christmas!",
  merryDescription: "Thank you for a year of learning, building and creating together.",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  shake: "Shake the snow",
  allowMotion: "Tap to play with the snow",
  tiltHint: "Tilt or shake your phone",
};

/**
 * A full-width band with a frost border and baubles, counting down to
 * Christmas Day in the visitor's time zone. From 25 December it says "Merry
 * Christmas"; outside the season it renders nothing. The numbers fill in
 * after mount, so the server render and first paint agree.
 */
export const ChristmasCountdown = React.forwardRef<HTMLElement, ChristmasCountdownProps>(
  ({ mode = "auto", tone = "ink", snowGlobe = true, labels, className, ...props }, ref) => {
    const l = { ...DEFAULT_LABELS, ...labels };
    const active = useChristmasActive();
    // undefined until mounted; null means it is already Christmas.
    const [remaining, setRemaining] = React.useState<Remaining | null | undefined>(undefined);

    React.useEffect(() => {
      if (mode === "merry") return;
      const tick = () => {
        const now = new Date();
        setRemaining(mode === "auto" && isChristmasTime(now) ? null : until(nextChristmas(now), now));
      };
      tick();
      const id = window.setInterval(tick, 1000);
      return () => window.clearInterval(id);
    }, [mode]);

    if (!active) return null;
    const merry = mode === "merry" || (mode === "auto" && remaining === null);

    return (
      <section ref={ref} className={cx("sla-countdown", `sla-countdown--${tone}`, className)} {...props}>
        <Frost />
        <Baubles />
        {snowGlobe && <SnowGlobe shakeLabel={l.shake} allowMotionLabel={l.allowMotion} tiltHint={l.tiltHint} />}
        <div className="sla-countdown__body">
          <h2 className="sla-countdown__title">{merry ? l.merryTitle : l.title}</h2>
          <p className="sla-countdown__description">{merry ? l.merryDescription : l.description}</p>
          {!merry && (
            <div className="sla-countdown__units" role="timer" aria-live="off">
              <Unit value={remaining?.days ?? null} label={l.days} />
              <Unit value={remaining?.hours ?? null} label={l.hours} />
              <Unit value={remaining?.minutes ?? null} label={l.minutes} />
              <Unit value={remaining?.seconds ?? null} label={l.seconds} />
            </div>
          )}
        </div>
      </section>
    );
  },
);
ChristmasCountdown.displayName = "ChristmasCountdown";
