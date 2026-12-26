import * as React from "react";
import { Icon, StatCard } from "../../../src";
import type { Example } from "../types";

const icon = <Icon name="menu" />;

export const example: Example = {
  id: "stat-card",
  name: "StatCard",
  category: "Data display",
  summary: "A clickable card led by one number, for a section whose count says the most about it. Stat shows a figure; StatCard is a link to what the figure counts.",
  ground: "subtle",
  render: () => (
    <div className="demo-stack">
      <div className="demo-row">
        <StatCard href="#stat-card" value="12" label="Sections" detail="4 types · 214 people" icon={icon} />
        <StatCard href="#stat-card" variant="bold" value="12" label="Sections" detail="4 types · 214 people" icon={icon} />
        <StatCard href="#stat-card" variant="tile" value="12" label="Sections" detail="in 4 types" icon={icon} style={{ width: 280 }} />
      </div>
      <div className="demo-grid">
        <StatCard
          href="#stat-card"
          variant="gauge"
          value={<>214<small>of 240 placed</small></>}
          label="Sections"
          detail="26 people are not in a section yet"
          progress={89}
          icon={icon}
        />
        <StatCard href="#stat-card" variant="row" value="12" label="Sections" detail="4 types · 214 people" />
      </div>
    </div>
  ),
  code: `<StatCard href="/sections" value="12" label="Sections" detail="4 types · 214 people" icon={<SectionsIcon />} />

<StatCard variant="bold" value="12" label="Sections" detail="4 types · 214 people" href="/sections" />
<StatCard variant="tile" value="12" label="Sections" detail="in 4 types" href="/sections" />

<StatCard
  variant="gauge"
  value={<>214<small>of 240 placed</small></>}
  label="Sections"
  detail="26 people are not in a section yet"
  progress={89}
  href="/sections"
/>

<StatCard variant="row" value="12" label="Sections" detail="4 types · 214 people" href="/sections" />`,
  props: [
    { name: "value", type: "ReactNode", description: "The figure the card leads with. Wrap trailing words in `<small>`." },
    { name: "label", type: "ReactNode", description: "The card's name." },
    { name: "detail", type: "ReactNode", description: "A short supporting line." },
    { name: "icon", type: "ReactNode", description: "" },
    { name: "variant", type: '"number" | "tile" | "gauge" | "row" | "bold"', default: '"number"', description: "`number` and `bold` are 176px squares; the others fill their column." },
    { name: "progress", type: "number", description: "0 to 100, for the bar in the `gauge` look." },
    { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
  ],
};
