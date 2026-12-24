// Foundations
export { ThemeProvider, Band, Container } from "./components/Band";
export type { BandProps, ThemeProviderProps } from "./components/Band";
export { Icon, iconNames } from "./components/Icon";
export type { IconName, IconProps } from "./components/Icon";

// Layout
export { Section, SectionHeader, PageHeader, Separator } from "./components/Layout";
export type { SectionHeaderProps, PageHeaderProps, SeparatorProps } from "./components/Layout";

// Typography
export { Eyebrow, Heading, Lead, TextLink } from "./components/Typography";
export type { EyebrowProps, HeadingProps, TextLinkProps } from "./components/Typography";

// Actions
export { Button, buttonClass } from "./components/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button";
export { BackLink, Menu } from "./components/Navigation";
export type { BackLinkProps, MenuProps, MenuItem } from "./components/Navigation";
export { SegmentedControl } from "./components/Controls";
export type { SegmentedControlProps } from "./components/Controls";

// Forms
export { Input, Textarea, Label, Field } from "./components/Field";
export type { FieldProps } from "./components/Field";
export { Select, Checkbox, RadioGroup, Switch } from "./components/Controls";
export type { CheckboxProps, RadioGroupProps, RadioOption, SwitchProps } from "./components/Controls";

// Data display
export { Badge, Pill } from "./components/Badge";
export type { BadgeProps, BadgeVariant, PillProps } from "./components/Badge";
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CodedCard } from "./components/Card";
export type { CardProps, CodedCardProps } from "./components/Card";
export {
  Avatar, AvatarGroup, avatarTone, initials,
  Stat,
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption,
  List, ListItem,
  Tile, TileGrid,
  Progress, ProgressRing, Steps,
  Accordion, AccordionItem,
} from "./components/Display";
export type {
  AvatarProps, AvatarGroupProps, AvatarTone, StatProps, TableProps, ListItemProps, TileProps,
  ProgressProps, ProgressRingProps, Step, StepState, StepsProps, AccordionItemProps,
} from "./components/Display";

// Clickable cards that open a section
export { CardChips } from "./components/CardChips";
export type { CardChip, CardChipsProps } from "./components/CardChips";
export { LinkCard } from "./components/LinkCard";
export type { LinkCardProps, LinkCardVariant } from "./components/LinkCard";
export { HubCard } from "./components/HubCard";
export type { HubCardProps, HubLink } from "./components/HubCard";
export { LinkRows } from "./components/LinkRows";
export type { LinkRowsProps, LinkRow } from "./components/LinkRows";
export { StatCard } from "./components/StatCard";
export type { StatCardProps, StatCardVariant } from "./components/StatCard";
export { BentoCard } from "./components/BentoCard";
export type { BentoCardProps, BentoGroup } from "./components/BentoCard";
export { TicketCard } from "./components/TicketCard";
export type { TicketCardProps } from "./components/TicketCard";
export { FolderCard } from "./components/FolderCard";
export type { FolderCardProps } from "./components/FolderCard";
export { TitleCard } from "./components/TitleCard";
export type { TitleCardProps } from "./components/TitleCard";

// Navigation
export { Tabs, TabsList, TabsTrigger, TabsContent, Breadcrumb, Pagination, pageRange, SkipLink } from "./components/Navigation";
export type { TabsProps, TabsTriggerProps, TabsContentProps, BreadcrumbProps, PaginationProps } from "./components/Navigation";

// Feedback
export { Alert, EmptyState, Spinner, Skeleton } from "./components/Feedback";
export type { AlertProps, AlertTone, EmptyStateProps, SpinnerProps, SkeletonProps } from "./components/Feedback";
export { ToastProvider, useToast } from "./components/Toast";
export type { ToastOptions, ToastTone } from "./components/Toast";

// Overlays
export { Dialog, Tooltip } from "./components/Overlay";
export type { DialogProps, TooltipProps } from "./components/Overlay";

// Motion
export { Reveal, CountUp } from "./components/Motion";
export type { RevealProps, CountUpProps } from "./components/Motion";

// Seasonal
export {
  Christmas, ChristmasPreview, isChristmasSeason, useChristmasActive,
  SnowCap, SnowDrift, Icicles, SantaHat, SantaHatGraphic, Snowflake, Frost, Baubles,
} from "./components/Christmas";
export type {
  ChristmasProps, ChristmasDecoration, SnowCapProps, SnowDriftProps, IciclesProps, SantaHatProps, SantaHatGraphicProps,
  HatPosition, SnowflakeProps, FrostProps, FrostTone, BaublesProps, BaubleSpec,
} from "./components/Christmas";
export { Snowfall, SnowGlobe } from "./components/Snow";
export type { SnowfallProps, SnowGlobeProps } from "./components/Snow";
export { SnowfallLoader } from "./components/SnowfallLoader";
export type { SnowfallLoaderProps } from "./components/SnowfallLoader";
export { ChristmasCountdown } from "./components/ChristmasCountdown";
export { HangingSnowflakes } from "./components/HangingSnowflakes";
export { ChristmasMusic, ChristmasMusicButton } from "./components/ChristmasMusic";
export type { ChristmasMusicProps, ChristmasMusicButtonProps } from "./components/ChristmasMusic";
export type { HangingSnowflakesProps } from "./components/HangingSnowflakes";
export type { ChristmasCountdownProps, ChristmasCountdownLabels } from "./components/ChristmasCountdown";

// Utilities
export { cx } from "./components/utils";
export * as tokens from "./tokens";
export type { BrandColor, ColorToken, ThemeName, LogoVariant } from "./tokens";

export { SignInButton } from "./components/SignInButton";
export type { SignInButtonProps } from "./components/SignInButton";
