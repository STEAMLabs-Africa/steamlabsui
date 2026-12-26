import * as React from "react";
import { BentoCard } from "../../../src";
import type { Example } from "../types";

const text = { title: "Sections", description: "The structure, its types and who is in each" };
const a = [{ name: "Amina Wanjiru" }, { name: "Kwame Mensah" }, { name: "Lindiwe Dube" }];
const b = [{ name: "Tendai Moyo" }, { name: "Zainab Bello" }, { name: "Yusuf Ali" }];

export const example: Example = {
  id: "bento-card",
  name: "BentoCard",
  category: "Data display",
  summary: "A large tile with a small preview drawing on top, so the picture explains the section. Give it groups of people and the preview is built from them.",
  ground: "subtle",
  render: () => (
    <div className="demo-grid">
      <BentoCard href="#bento-card" {...text} />
      <BentoCard
        href="#bento-card"
        {...text}
        groups={[
          { people: a, caption: "18 people" },
          { people: b, caption: "22 people" },
          { people: [...a].reverse(), caption: "16 people" },
        ]}
      />
    </div>
  ),
  code: `<BentoCard href="/sections" title="Sections" description="The structure, its types and who is in each" />

<BentoCard
  href="/sections"
  title="Sections"
  description="The structure, its types and who is in each"
  groups={[
    { people: classA, caption: "18 people" },
    { people: classB, caption: "22 people" },
    { people: classC, caption: "16 people" },
  ]}
/>

{/* Your own drawing */}
<BentoCard title="Routes" preview={<img src={map} alt="" />} href="/routes" />`,
  props: [
    { name: "title / description", type: "ReactNode", description: "" },
    { name: "groups", type: "{ people, caption? }[]", description: "Up to three groups of people drawn in the preview. Without them it is a sketch of nested bars." },
    { name: "preview", type: "ReactNode", description: "Your own preview, in place of the built-in drawings." },
    { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
  ],
};
