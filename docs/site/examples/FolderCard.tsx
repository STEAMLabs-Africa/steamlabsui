import * as React from "react";
import { FolderCard } from "../../../src";
import type { Example } from "../types";

const text = { title: "Sections", description: "The structure, its types and who is in each" };

export const example: Example = {
  id: "folder-card",
  name: "FolderCard",
  category: "Data display",
  summary: "A card drawn as a folder. It opens on hover and focus, hinting that there is content inside; with `chips`, a page slides out carrying the values.",
  ground: "subtle",
  render: () => (
    <div className="demo-grid">
      <FolderCard href="#folder-card" tab="12 inside" {...text} />
      <FolderCard
        href="#folder-card"
        tab="Peek inside"
        {...text}
        chips={[{ value: 12, label: "sections" }, { value: 4, label: "types" }, { value: 214, label: "people" }]}
      />
    </div>
  ),
  code: `<FolderCard href="/sections" tab="12 inside" title="Sections" description="The structure, its types and who is in each" />

<FolderCard
  href="/sections"
  tab="Peek inside"
  title="Sections"
  description="The structure, its types and who is in each"
  chips={[{ value: 12, label: "sections" }, { value: 4, label: "types" }, { value: 214, label: "people" }]}
/>`,
  props: [
    { name: "title / description", type: "ReactNode", description: "" },
    { name: "tab", type: "ReactNode", description: "The words on the folder's tab." },
    { name: "chips", type: "CardChip[]", description: "Value chips on a page that slides out on hover or focus. On touch screens the page stays out." },
    { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
  ],
  notes: "Keep it to one or two cards on a page: a grid of folders all opening at once is too much motion.",
};
