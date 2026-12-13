import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Baubles, Christmas, ChristmasCountdown, ChristmasPreview, Frost, Icicles, SantaHat, SantaHatGraphic, SnowCap, SnowDrift,
  Snowfall, SnowfallLoader, Snowflake, SnowGlobe, isChristmasSeason, ChristmasMusic, ChristmasMusicButton, HangingSnowflakes,
} from "../src";
import { gravityFromTilt } from "../src/components/Snow";
import { nextChristmas } from "../src/components/ChristmasCountdown";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const preview = (el: React.ReactElement) => html(<ChristmasPreview>{el}</ChristmasPreview>);

describe("Christmas season", () => {
  test("runs from 1 December to 6 January", () => {
    expect(isChristmasSeason(new Date(2026, 10, 30))).toBe(false);
    expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true);
    expect(isChristmasSeason(new Date(2026, 11, 25))).toBe(true);
    expect(isChristmasSeason(new Date(2027, 0, 6))).toBe(true);
    expect(isChristmasSeason(new Date(2027, 0, 7))).toBe(false);
    expect(isChristmasSeason(new Date(2026, 6, 15))).toBe(false);
  });

  test("nextChristmas rolls over to next year after the day", () => {
    expect(nextChristmas(new Date(2026, 11, 12)).getFullYear()).toBe(2026);
    expect(nextChristmas(new Date(2026, 11, 26)).getFullYear()).toBe(2027);
  });
});

describe("Christmas", () => {
  test("renders the child alone until the date is checked, so prerendered pages hydrate cleanly", () => {
    const out = html(<Christmas decorations={["snowCap", "santaHat"]}><button>Join</button></Christmas>);
    expect(out).toBe('<div class="sla-christmas"><button>Join</button></div>');
  });

  test("adds the chosen decorations inside ChristmasPreview", () => {
    const out = preview(<Christmas block decorations={["snowCap", "snowDrift", "icicles", "santaHat", "frost", "baubles"]}><p>Card</p></Christmas>);
    expect(out).toContain("sla-christmas sla-christmas--block");
    for (const c of ["sla-snow-cap", "sla-snow-drift", "sla-icicles", "sla-santa-hat", "sla-frost", "sla-baubles"]) expect(out).toContain(c);
    expect(out.indexOf("<p>Card</p>")).toBeLessThan(out.indexOf("sla-snow-cap"));
  });

  test("leaves out decorations that were not asked for", () => {
    const out = preview(<Christmas decorations={["santaHat"]}><span>x</span></Christmas>);
    expect(out).toContain("sla-santa-hat");
    expect(out).not.toContain("sla-snow-cap");
  });

  test("every decoration is hidden from screen readers", () => {
    for (const el of [<SnowCap />, <SnowDrift />, <Icicles />, <SantaHat />, <SantaHatGraphic />, <Snowflake />, <Frost />, <Baubles />]) {
      expect(html(el)).toContain('aria-hidden="true"');
    }
  });

  test("the hat leans with its corner", () => {
    expect(html(<SantaHat position="top-left" />)).toContain("rotate(-18deg)");
    expect(html(<SantaHat />)).toContain("rotate(18deg)");
    expect(html(<SantaHat position="top-center" tilt={5} />)).toContain("rotate(5deg)");
  });

  test("the frost layout is seeded, so server and browser agree", () => {
    expect(html(<Frost />)).toBe(html(<Frost />));
    expect(html(<Frost tone="pacific" />)).toContain("sla-frost--pacific");
  });

  test("icicle pattern ids are unique per instance", () => {
    const out = html(<><Icicles /><Icicles /></>);
    const ids = [...out.matchAll(/<pattern id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBe(2);
    expect(ids[0]).not.toBe(ids[1]);
  });

  test("baubles marked wideOnly drop out on phones", () => {
    expect(html(<Baubles />)).toContain("sla-bauble--wide-only");
  });
});

describe("Snow", () => {
  test("Snowfall places its flakes after mount, so the server renders nothing", () => {
    expect(preview(<Snowfall gather />)).toBe("");
  });

  test("SnowGlobe server-renders an empty canvas and no controls", () => {
    const out = html(<SnowGlobe />);
    expect(out).toContain('<canvas aria-hidden="true" class="sla-snow-globe__canvas">');
    expect(out).not.toContain("<button");
  });

  test("SnowfallLoader server-renders the screen, its content and an empty canvas, with no sound button yet", () => {
    const out = html(<SnowfallLoader><span>Logo</span></SnowfallLoader>);
    expect(out).toContain('role="status"');
    expect(out).toContain('class="sla-snowfall-loader"');
    expect(out).toContain('<div class="sla-snowfall-loader__content sla-snowfall-loader__content--glow"><span>Logo</span></div>');
    expect(out).toContain('<canvas aria-hidden="true" class="sla-snowfall-loader__canvas">');
    expect(out).toContain("sla-snowfall-loader__baubles");
    expect(out).not.toContain("<button");
  });

  test("SnowfallLoader options: contained, no baubles, no glow", () => {
    const out = html(<SnowfallLoader contained baubles={false} glow={false} sound={false} />);
    expect(out).toContain("sla-snowfall-loader--contained");
    expect(out).not.toContain("sla-snowfall-loader__baubles");
    expect(out).not.toContain("sla-snowfall-loader__content--glow");
  });

  test("the built-in jingle is an MP3 data URL small enough to ship", async () => {
    const { jingleUrl } = await import("../src/sounds/jingle.generated");
    expect(jingleUrl.startsWith("data:audio/mpeg;base64,")).toBe(true);
    expect(jingleUrl.length).toBeLessThan(80_000);
  });

  test("gravityFromTilt: upright is down, tilted right is right, flat is nothing", () => {
    const close = ([x, y]: [number, number], [ex, ey]: [number, number]) => {
      expect(x).toBeCloseTo(ex, 5);
      expect(y).toBeCloseTo(ey, 5);
    };
    close(gravityFromTilt(90, 0), [0, 1]);
    close(gravityFromTilt(0, 90), [1, 0]);
    close(gravityFromTilt(0, 0), [0, 0]);
    // Held sideways (screen turned 90°), the same physical "down" maps to the screen's side.
    close(gravityFromTilt(0, -90, 90), [0, 1]);
  });
});

describe("ChristmasCountdown", () => {
  test("renders nothing out of season", () => {
    expect(html(<ChristmasCountdown />)).toBe("");
  });

  test("in preview: a Clover Green band with blank units until mounted", () => {
    const out = preview(<ChristmasCountdown mode="countdown" />);
    expect(out).toContain("sla-countdown sla-countdown--ink");
    expect(out).toContain("Christmas is coming!");
    expect(out).toContain('role="timer"');
    expect(out.match(/sla-countdown__value">–</g)?.length).toBe(4);
  });

  test("merry mode, a brand tone and translated labels", () => {
    const out = preview(<ChristmasCountdown mode="merry" tone="jazzberry" snowGlobe={false} labels={{ merryTitle: "Krismasi Njema!" }} />);
    expect(out).toContain("sla-countdown--jazzberry");
    expect(out).toContain("Krismasi Njema!");
    expect(out).not.toContain('role="timer"');
    expect(out).not.toContain("sla-snow-globe");
  });
});

describe("hanging snowflakes and Christmas music", () => {
  test("HangingSnowflakes: two strands in season, nothing out of it", () => {
    const out = preview(<HangingSnowflakes tone="pacific" align="after" size={12} />);
    expect(out).toContain("sla-hanging-snowflakes--pacific");
    expect(out).toContain("sla-hanging-snowflakes--after");
    expect(out.match(/sla-hanging-snowflakes__strand"/g)?.length).toBe(2);
    expect(out).toContain('aria-hidden="true"');
    expect(html(<HangingSnowflakes />)).toBe("");
  });

  test("ChristmasMusicButton: a labelled bell in season, on by default; nothing out of season", () => {
    const out = preview(<ChristmasMusicButton offLabel="Muziek uit" />);
    expect(out).toContain('aria-label="Muziek uit"');
    expect(out).toContain('aria-pressed="true"');
    expect(out).toContain("sla-music-button");
    expect(html(<ChristmasMusicButton />)).toBe("");
  });

  test("ChristmasMusic renders no markup", () => {
    expect(preview(<ChristmasMusic src="/jingle-loop.mp3" />)).toBe("");
  });
});
