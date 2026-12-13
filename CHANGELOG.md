# Changelog

## Unreleased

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
