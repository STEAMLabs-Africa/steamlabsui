import * as React from "react";

/* Shared by the loader's jingle and <ChristmasMusic>: the fades, the Web
   Audio helpers, and the visitor's one on/off choice for Christmas sound. */

/** Seconds to fade in when sound starts partway through, and to fade out whenever it stops. */
export const FADE_IN = 0.3;
export const FADE_OUT = 0.8;

export function audioContextClass(): typeof AudioContext | undefined {
  if (typeof window === "undefined") return undefined;
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
}

/** Moves a gain to `to` over `secs`, from wherever it is now. */
export function rampGain(ctx: AudioContext, gain: GainNode, to: number, secs: number) {
  const now = ctx.currentTime, g = gain.gain;
  g.cancelScheduledValues(now);
  g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(to, now + secs);
}

/* ------------------------------------------------- on/off preference */

const SOUND_KEY = "steamlabsui:jingle";
const listeners = new Set<() => void>();
let cached: boolean | null = null;

/** Whether the visitor wants Christmas sound. On unless they turned it off; remembered on this device. */
export function isJingleOn(): boolean {
  if (typeof window === "undefined") return true;
  if (cached === null) {
    try {
      cached = window.localStorage?.getItem(SOUND_KEY) !== "off";
    } catch {
      cached = true;
    }
  }
  return cached;
}

/** Turns Christmas sound on or off everywhere: the loader's bell and every music button follow. */
export function setJingleOn(on: boolean) {
  cached = on;
  try {
    window.localStorage?.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    /* private mode: remembered for this page only */
  }
  listeners.forEach((listener) => listener());
}

/** The visitor's Christmas sound choice, kept in step across components. */
export function useJingleOn(): boolean {
  return React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    isJingleOn,
    () => true,
  );
}
