# Changelog

## Unreleased

- Added nine components for cards that open a section of an app, all in Data display:
  - `LinkCard`: one section per card, with optional value chips and a footer (an `AvatarGroup`, a date, a `Progress` bar). `variant` picks one of ten looks: `outlined`, `reveal`, `tonal`, `elevated`, `footer`, `glow`, `bold`, `glass`, `clay` or `mono`. `empty` is the dashed state for a section with nothing set up.
  - `CardChips`: the value chips, usable on their own. `tone: "attention"` is Fuel Yellow.
  - `HubCard`: a card that lists the pages inside a section as links. `variant` is `plain`, `progress` (a small bar per link) or `glow`.
  - `LinkRows`: a grouped list of drill-down rows, `plain` or `tonal`.
  - `StatCard`: a link led by one number, as `number`, `tile`, `gauge`, `row` or `bold`.
  - `BentoCard`: a tile with a preview drawing, built from `groups` of people or your own `preview`.
  - `TicketCard`: a ticket with a stub and notches; `progress` adds a bar.
  - `FolderCard`: a folder that opens on hover and focus; `chips` go on a page that slides out.
  - `TitleCard`: an outlined title that fills with colour, `fill` or `mono`.
  - Every one takes `asChild` (or a `link` per row) for router links, uses tokens only, and stops moving under reduced motion.
- Docs: a hub page example built from six `LinkCard`s in a `TileGrid`.

## 1.3.0

- Added `HangingSnowflakes` to the Seasonal category: put it inside a button or link (with `position: relative`) and two snowflakes drop on strings from its top edge on hover or keyboard focus, then sway to a stop. `tone` is `"light"` or `"pacific"`, `align` is `"start"`, `"center"` or `"after"` (just past the label), and `size` sets the larger flake. Hidden on touch screens, still for reduced motion.
- Added `ChristmasMusic` and `ChristmasMusicButton`: quiet music looping behind the page (default volume 0.1) with a round bell to turn it off. The library ships the track as `steamlabsui/sounds/jingle-loop.mp3`, 29.6 seconds that loop without a seam. `paused` fades it out and waits, for example while `SnowfallLoader` plays. If the browser blocks sound, it starts on the visitor's first tap, click or key press. The bell and the loader's bell now share one on/off choice, remembered on the device.
- `SnowfallLoader`'s jingle is quieter and no longer stops dead: it plays at 30% by default (new `volume` prop, 0 to 1), fades in, fades gently over the end of the recording, and fades out over 0.8 seconds when the bell turns it off. Sound now goes through Web Audio so the level and fades also work on iPhones.
- Docs: a Christmas site mockup showing every seasonal touch together on a stand-in home page, with a switch for each.

## 1.2.1

- `SnowfallLoader` on wide screens: the baubles keep their drawn size in the two top corners (they were stretched and cut off), and snowflakes stay tiny (they were enlarged past a flake limit). Large screens now draw up to 240,000 flakes, with a cheaper sway calculation to pay for it.

## 1.2.0

- Added `SnowfallLoader` to the Seasonal category: a Christmas loading screen. Tiny snowflakes fall in from the top and multiply into thick snow without going fully white, the centre content glows Fuel Yellow, the screen cross-fades to the page behind, and the snow thins out (about 5.5 seconds). Line-drawn baubles hang from the top. A built-in sleigh-bell recording plays with the snow (a free-to-use sound effect, loaded only when a loader plays, also exported as `steamlabsui/sounds/jingle.mp3` and `.webm`); `sound` can instead take your own recording, or `"bells"` for bells generated in the browser, which are also the fallback; a bell button turns sound on or off and remembers the choice. Reduced-motion visitors get a plain fade and no sound.

## 1.1.0

- Added the **Seasonal** category with Christmas decorations, all in brand colours: `Christmas` (wraps any element and adds `snowCap`, `snowDrift`, `icicles`, `santaHat`, `frost` or `baubles`), `SnowCap`, `SnowDrift`, `Icicles`, `SantaHat`, `SantaHatGraphic`, `Snowflake`, `Frost`, `Baubles`, `Snowfall` (with an optional gathering bank), `SnowGlobe` (snow that settles and can be tilted and shaken on phones) and `ChristmasCountdown` (Clover Green by default, or Jazzberry Jam or Pacific Blue).
- Seasonal pieces switch themselves on from 1 December to 6 January, checked after mount so prerendered pages hydrate cleanly. `ChristmasPreview` forces them on for previews; `isChristmasSeason` and `useChristmasActive` are exported for your own seasonal touches.
- Added `SignInButton`: the "Sign in with STEAMLabs ID" button, a real link to the app's sign-in route.
- Docs: the STEAMLabs UI logo in the top bar and as the loading screen, which now finishes on every reload; the page is written as ASCII so apostrophes never turn into mojibake.

## 1.0.0

- Renamed the package from `@steamlabs/ui` to `steamlabsui`.
- Added the components found across the STEAMLabs repos (see `docs/INVENTORY.md`): `Icon`, `Section`, `SectionHeader`, `PageHeader`, `Separator`, `TextLink`, `BackLink`, `Menu`, `SegmentedControl`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Avatar`, `AvatarGroup`, `CodedCard`, `Stat`, `Table`, `List`, `ListItem`, `Tile`, `TileGrid`, `Progress`, `ProgressRing`, `Steps`, `Accordion`, `Tabs`, `Breadcrumb`, `Pagination`, `SkipLink`, `Alert`, `EmptyState`, `Spinner`, `Skeleton`, `ToastProvider` and `useToast`, `Dialog`, `Tooltip`, `Reveal`, `CountUp`.
- `Button` gains `loading`; `Badge` gains the `neutral` variant and `dot`; `Field` gains `required`.
- Added the `--subtle` neutral token for hover rows, tracks and skeletons.
- Added the ReadMe-style docs site (`bun run docs`), the `bun run new` component scaffold and the release workflow.

## 0.1.0

- First version: tokens, CSS, brand layer, Tailwind theme, `Button`, `Badge`, `Pill`, `Card`, `Input`, `Textarea`, `Label`, `Field`, `Eyebrow`, `Heading`, `Lead`, `Band`, `Container`, `ThemeProvider`, `Logo`.
