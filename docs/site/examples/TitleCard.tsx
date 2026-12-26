import * as React from "react";
import { TitleCard } from "../../../src";
import type { Example } from "../types";

export const example: Example = {
  id: "title-card",
  name: "TitleCard",
  category: "Data display",
  summary: "A card whose title is the graphic: an outlined word that fills with colour on hover and focus, so no icon is needed.",
  ground: "subtle",
  render: () => (
    <div className="demo-grid">
      <TitleCard href="#title-card" eyebrow="03" title="Sections" description="The structure, its types and who is in each" />
      <TitleCard href="#title-card" variant="mono" eyebrow="Settings / 03" title="Sections" meta="12 sections · 4 types · 214 people" />
    </div>
  ),
  code: `<TitleCard href="/sections" eyebrow="03" title="Sections" description="The structure, its types and who is in each" />

<TitleCard
  variant="mono"
  href="/sections"
  eyebrow="Settings / 03"
  title="Sections"
  meta="12 sections · 4 types · 214 people"
/>`,
  props: [
    { name: "title", type: "ReactNode", description: "One or two short words, set at 48px. Longer titles are cut off." },
    { name: "description", type: "ReactNode", description: "" },
    { name: "eyebrow", type: "ReactNode", description: "A small label in the top row." },
    { name: "meta", type: "ReactNode", description: "A line of detail under the title." },
    { name: "variant", type: '"fill" | "mono"', default: '"fill"', description: "`fill` is Clover Green; `mono` is dark grey with monospace details." },
    { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
  ],
};
