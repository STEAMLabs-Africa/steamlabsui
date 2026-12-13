import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Christmas, ChristmasCountdown, ChristmasPreview, Snowfall, SnowGlobe } from "../../../src";
import type { Example } from "../types";

const box: React.CSSProperties = { position: "relative", overflow: "hidden", borderRadius: 12, height: 220 };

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
];
