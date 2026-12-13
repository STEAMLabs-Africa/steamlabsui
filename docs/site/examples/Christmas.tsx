import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Christmas, ChristmasCountdown, ChristmasMusicButton, ChristmasPreview, Snowfall, SnowfallLoader, SnowGlobe } from "../../../src";
import { Logo } from "../../../src/logo";
import type { Example } from "../types";

const box: React.CSSProperties = { position: "relative", overflow: "hidden", borderRadius: 12, height: 220 };

function SnowfallLoaderDemo() {
  const [run, setRun] = React.useState(0);
  return (
    <div>
      <div style={{ ...box, height: 420, background: "var(--background)", border: "1px solid var(--border)" }}>
        <div style={{ padding: 32 }}>
          <h3 style={{ margin: 0 }}>The page behind the loader</h3>
          <p>It shows through the thick snow, then the snow thins out.</p>
        </div>
        {run > 0 && (
          <SnowfallLoader key={run} contained>
            <Logo variant="white" width={180} />
          </SnowfallLoader>
        )}
      </div>
      <div style={{ marginTop: 12 }}>
        <Button onClick={() => setRun((r) => r + 1)}>{run ? "Replay" : "Play the loader"}</Button>
      </div>
    </div>
  );
}

export const examples: Example[] = [
  {
    id: "christmas",
    name: "Christmas",
    category: "Seasonal",
    summary:
      "Dresses any element for Christmas without changing it: wrap it and pick decorations. From 1 December to 6 January they appear; the rest of the year the wrapper renders only its child, so it can stay in place all year.",
    render: () => (
      <ChristmasPreview>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 48, padding: "32px 16px 40px" }}>
          <Christmas decorations={["snowCap", "santaHat"]}>
            <Button>Join a program</Button>
          </Christmas>
          <Christmas decorations={["icicles"]}>
            <Badge>New</Badge>
          </Christmas>
          <Christmas decorations={["snowCap", "snowDrift"]} hat="top-left">
            <Card style={{ width: 240 }}>
              <CardHeader><CardTitle>AI literacy</CardTitle></CardHeader>
              <CardContent>Ages 13 to 17, every Saturday.</CardContent>
            </Card>
          </Christmas>
        </div>
      </ChristmasPreview>
    ),
    code: `<Christmas decorations={["snowCap", "santaHat"]}>
  <Button>Join a program</Button>
</Christmas>

<Christmas decorations={["icicles"]}>
  <Badge>New</Badge>
</Christmas>

<Christmas decorations={["snowCap", "snowDrift"]}>
  <Card>…</Card>
</Christmas>

{/* Previews and docs: show them whatever the date. */}
<ChristmasPreview>…</ChristmasPreview>`,
    props: [
      { name: "decorations", type: '("snowCap" | "snowDrift" | "icicles" | "santaHat" | "frost" | "baubles")[]', description: "Which decorations to add." },
      { name: "hat", type: '"top-left" | "top-right" | "top-center"', default: '"top-right"', description: "Corner for the Santa hat." },
      { name: "hatSize", type: "number", default: "40", description: "Santa hat width in px." },
      { name: "hatTilt", type: "number", description: "Santa hat rotation in degrees. Defaults to a lean that suits the corner." },
      { name: "tone", type: '"light" | "pacific"', default: '"light"', description: "Frost and baubles: white for coloured grounds, Pacific Blue for white ones." },
      { name: "block", type: "boolean", default: "false", description: "Full width instead of hugging the child: for headers, cards and sections." },
    ],
    notes:
      "Each decoration is also exported on its own (`SnowCap`, `SnowDrift`, `Icicles`, `SantaHat`, `SantaHatGraphic`, `Snowflake`, `Frost`, `Baubles`) for placing inside any `position: relative` element. They ignore the pointer and are hidden from screen readers. A parent with `overflow: hidden` clips anything that sticks out, such as a hat. Snow is the page background with a faint Pacific shade; set `--sla-snow` and `--sla-snow-shade` to change it.",
  },
  {
    id: "snowfall",
    name: "Snowfall",
    category: "Seasonal",
    summary:
      "Light falling snow that never blocks clicks. Across the whole screen by default, or inside one box with `contained`. With `gather`, the snow lands and builds a bank along the bottom.",
    render: () => (
      <ChristmasPreview>
        <div style={{ ...box, background: "var(--ink)" }}>
          <Snowfall contained gather count={50} gatherSeconds={20} />
        </div>
      </ChristmasPreview>
    ),
    code: `{/* Across the page, from the root layout */}
<Snowfall />

{/* Inside one section, piling up at the bottom */}
<section style={{ position: "relative" }}>
  <Snowfall contained gather />
</section>`,
    props: [
      { name: "count", type: "number", default: "60", description: "Flakes at a time. 40 to 80 reads as snow; more reads as noise." },
      { name: "contained", type: "boolean", default: "false", description: "Snow inside the nearest relative parent instead of across the screen." },
      { name: "gather", type: "boolean | number", default: "false", description: "Pile the snow into a bank: 40px in a box, 20px across the screen, or a height in px." },
      { name: "gatherSeconds", type: "number", default: "60", description: "Seconds for the bank to reach full height." },
    ],
    notes: "Visitors who prefer reduced motion see no falling snow; with `gather` they see a still bank.",
    ground: "ink",
  },
  {
    id: "snowfall-loader",
    name: "SnowfallLoader",
    category: "Seasonal",
    summary:
      "A Christmas loading screen. Tiny snowflakes fall in from the top and multiply into thick snow, the logo glows, the screen cross-fades to the page behind, and the snow thins out. About 5.5 seconds, with a sleigh-bell jingle and a bell button to turn them off.",
    render: () => <SnowfallLoaderDemo />,
    code: `{loading && (
  <SnowfallLoader onReveal={() => setPageVisible(true)} onDone={() => setLoading(false)}>
    <Logo variant="white" />
  </SnowfallLoader>
)}`,
    props: [
      { name: "children", type: "ReactNode", description: "What sits in the middle, usually a logo." },
      { name: "contained", type: "boolean", default: "false", description: "Cover the nearest relative parent instead of the whole screen." },
      { name: "baubles", type: "boolean", default: "true", description: "Line-drawn baubles hanging from the top." },
      { name: "glow", type: "boolean", default: "true", description: "Fuel Yellow glow on the centre content at the thickest point." },
      { name: "sound", type: 'boolean | "bells" | string', default: "true", description: 'true plays the built-in sleigh-bell recording; "bells" plays bells made in the browser; any other string is the URL of your own recording; false is silent.' },
      { name: "volume", type: "number", default: "0.3", description: "Loudness of the jingle, 0 to 1. It fades in when it starts and fades out whenever it stops." },
      { name: "soundOnLabel / soundOffLabel", type: "string", description: "Labels for the bell button." },
      { name: "onReveal", type: "() => void", description: "The loading screen starts fading: show the page behind it." },
      { name: "onDone", type: "() => void", description: "The last flake has gone. The loader renders nothing after this." },
    ],
    notes:
      "Browsers only allow sound after the visitor has clicked or tapped on the site, so on a first visit the jingle stays silent until the bell button is used. The built-in recording (a free-to-use sound effect, about 46 KB) is only downloaded when a loader plays; the files are also at `steamlabsui/sounds/jingle.mp3` and `.webm`. If a recording cannot be played, bells made in the browser take over. Reduced-motion visitors get a plain fade and no sound. The screen colour is `--sla-loader-bg` and the snow is `--sla-snow`. It shows whatever the date: mount it only in season, for example with `useChristmasActive`.",
  },
  {
    id: "snow-globe",
    name: "SnowGlobe",
    category: "Seasonal",
    summary:
      "Snow that behaves like a snow globe inside a coloured band. Flakes settle into a real pile; on a phone, tilting slides it and shaking throws it back into the air. Desktops get a \"Shake the snow\" button.",
    render: () => (
      <div style={{ ...box, height: 260, background: "var(--jazzberry)" }}>
        <SnowGlobe snowing={50} />
      </div>
    ),
    code: `<section style={{ position: "relative", overflow: "hidden", background: "var(--jazzberry)" }}>
  <SnowGlobe />
  …
</section>`,
    props: [
      { name: "snowing", type: "number", default: "70", description: "Flakes in the air at a time." },
      { name: "pile", type: "number", default: "0.16", description: "Most of the box the settled snow may cover, 0 to 1." },
      { name: "shakeLabel", type: "string", default: '"Shake the snow"', description: "Desktop button." },
      { name: "allowMotionLabel", type: "string", default: '"Tap to play with the snow"', description: "iPhone button that asks for motion access." },
      { name: "tiltHint", type: "string", default: '"Tilt or shake your phone"', description: "Hint shown once the sensors are live." },
    ],
    notes:
      "Phone sensors only work over HTTPS. iPhones ask for motion access once, from a tap. The readings never leave the device. It pauses off screen and in background tabs, and is still for reduced motion. It shows whatever the date: put it inside a seasonal component such as `ChristmasCountdown`.",
  },
  {
    id: "christmas-countdown",
    name: "ChristmasCountdown",
    category: "Seasonal",
    summary:
      "A full-width band with a frost border, baubles and a snow globe, counting down to Christmas Day in the visitor's time zone. From 25 December it says \"Merry Christmas\"; outside the season it renders nothing.",
    render: () => (
      <ChristmasPreview>
        <div style={{ display: "grid", gap: 16 }}>
          <ChristmasCountdown mode="countdown" />
          <ChristmasCountdown mode="merry" tone="jazzberry" snowGlobe={false} />
        </div>
      </ChristmasPreview>
    ),
    code: `<ChristmasCountdown />

{/* Another brand tone, translated */}
<ChristmasCountdown
  tone="pacific"
  labels={{ title: "Krismasi inakuja!", days: "Siku" }}
/>`,
    props: [
      { name: "mode", type: '"auto" | "countdown" | "merry"', default: '"auto"', description: "`auto` follows the date; the others pin a state for previews." },
      { name: "tone", type: '"ink" | "jazzberry" | "pacific"', default: '"ink"', description: "Band colour: Clover Green, Jazzberry Jam or Pacific Blue." },
      { name: "snowGlobe", type: "boolean", default: "true", description: "Snow that settles and can be tilted and shaken." },
      { name: "labels", type: "Partial<ChristmasCountdownLabels>", description: "Wording, English by default: title, description, merryTitle, merryDescription, days, hours, minutes, seconds, shake, allowMotion, tiltHint." },
    ],
    notes: "The numbers fill in after mount, so the server render and first paint agree.",
  },
  {
    id: "christmas-music",
    name: "ChristmasMusic",
    category: "Seasonal",
    summary:
      "Quiet Christmas music looping behind the page, with a bell button to turn it off. It fades in and out instead of starting or stopping dead, and shares one on/off choice with the loader's bell, remembered on the device.",
    render: () => (
      <ChristmasPreview>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 24, color: "var(--foreground)" }}>
          <ChristmasMusicButton />
          <span>The bell turns Christmas sound on and off across the site.</span>
        </div>
      </ChristmasPreview>
    ),
    code: `import musicUrl from "steamlabsui/sounds/jingle-loop.mp3?url";

{/* Once, near the root. Paused while the loader plays its own jingle. */}
<ChristmasMusic src={musicUrl} paused={loaderShowing} />

{/* Somewhere always visible, such as the header */}
<ChristmasMusicButton />`,
    props: [
      { name: "src", type: "string", description: "URL of the track to loop. The library ships `sounds/jingle-loop.mp3`, 29.6 seconds that loop without a seam." },
      { name: "volume", type: "number", default: "0.1", description: "Loudness, 0 to 1." },
      { name: "paused", type: "boolean", default: "false", description: "Fade out and wait, for example while the loader plays." },
      { name: "ChristmasMusicButton onLabel / offLabel", type: "string", description: "Labels for the bell while the music is off, and while it is on." },
    ],
    notes:
      "Browsers only allow sound after the visitor has interacted with the site, so the music starts on the first tap, click or key press if it could not start before. Silent for reduced motion. Both render nothing out of season.",
  },
];
