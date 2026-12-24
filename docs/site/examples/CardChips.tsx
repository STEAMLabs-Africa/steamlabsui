import * as React from "react";
import { CardChips } from "../../../src";
import type { Example } from "../types";

export const example: Example = {
  id: "card-chips",
  name: "CardChips",
  category: "Data display",
  summary: "Small value chips that show where a section stands before its card is opened. LinkCard and FolderCard take them through a `chips` prop.",
  render: () => (
    <div className="demo-stack demo-stack--tight">
      <CardChips items={[{ value: 12, label: "sections" }, { value: 4, label: "types" }, { value: 214, label: "people" }]} />
      <CardChips items={[{ value: 240, label: "learners" }, { value: 26, label: "unplaced", tone: "attention" }]} />
      <CardChips dashed items={[{ label: "No routes yet" }]} />
    </div>
  ),
  code: `<CardChips items={[
  { value: 12, label: "sections" },
  { value: 4, label: "types" },
]} />

<CardChips items={[{ value: 26, label: "unplaced", tone: "attention" }]} />

<CardChips dashed items={[{ label: "No routes yet" }]} />`,
  props: [
    { name: "items", type: "{ value?, label, tone? }[]", description: "One chip each. `value` is shown bold before the label." },
    { name: "items[].tone", type: '"default" | "attention"', default: '"default"', description: "`attention` is Fuel Yellow, for a count that needs action." },
    { name: "dashed", type: "boolean", default: "false", description: "Dashed outlines, for a section with nothing set up yet." },
  ],
};
