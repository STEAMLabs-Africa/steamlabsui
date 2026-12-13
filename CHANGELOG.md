# Changelog

## Unreleased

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
