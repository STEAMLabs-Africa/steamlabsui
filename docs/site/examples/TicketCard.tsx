import * as React from "react";
import { Icon, TicketCard } from "../../../src";
import type { Example } from "../types";

export const example: Example = {
  id: "ticket-card",
  name: "TicketCard",
  category: "Data display",
  summary: "A card shaped like a ticket: a Clover Green stub, a perforation and two notches. Pass `progress` and the body carries a bar.",
  render: () => (
    <div className="demo-grid">
      <TicketCard
        href="#ticket-card"
        title="Sections"
        description="The structure, its types and who is in each"
        stub={<Icon name="menu" size={24} />}
        stubLabel="Sec"
        meta="12 sections"
      />
      <TicketCard
        href="#ticket-card"
        title="Sections"
        stub="12"
        stubLabel="Sections"
        progress={89}
        progressLabel="214 of 240 people placed"
        meta="26 unplaced"
      />
    </div>
  ),
  code: `<TicketCard
  href="/sections"
  title="Sections"
  description="The structure, its types and who is in each"
  stub={<SectionsIcon />}
  stubLabel="Sec"
  meta="12 sections"
/>

<TicketCard
  href="/sections"
  title="Sections"
  stub="12"
  stubLabel="Sections"
  progress={89}
  progressLabel="214 of 240 people placed"
  meta="26 unplaced"
/>`,
  props: [
    { name: "title / description", type: "ReactNode", description: "" },
    { name: "stub", type: "ReactNode", description: "What sits on the stub: an icon or a figure." },
    { name: "stubLabel", type: "ReactNode", description: "A tiny label under it." },
    { name: "meta", type: "ReactNode", description: "The left of the bottom row." },
    { name: "action", type: "ReactNode", default: '"Open"', description: "The right of the bottom row." },
    { name: "progress", type: "number", description: "0 to 100. Adds a progress bar under the title." },
    { name: "progressLabel", type: "string", description: "The words above the bar, also read by screen readers." },
    { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
  ],
  notes: "The notches are circles in the colour behind the card. On anything but the page background, set `--ticket-ground` on the card to that colour.",
};
