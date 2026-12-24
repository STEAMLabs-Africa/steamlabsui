import * as React from "react";
import { HubCard, Icon } from "../../../src";
import type { Example } from "../types";

const icon = <Icon name="menu" size={20} />;
const text = { title: "Sections", description: "The structure, its types and who is in each" };

export const example: Example = {
  id: "hub-card",
  name: "HubCard",
  category: "Data display",
  summary: "A card that lists the pages inside a section, so people go straight to the one they need instead of clicking twice.",
  ground: "subtle",
  render: () => (
    <div className="demo-grid">
      <HubCard
        icon={icon}
        {...text}
        links={[
          { label: "Structure", href: "#hub-card", meta: 12 },
          { label: "Types", href: "#hub-card", meta: 4 },
          { label: "Members", href: "#hub-card", meta: 214 },
        ]}
      />
      <HubCard
        variant="progress"
        icon={icon}
        {...text}
        links={[
          { label: "Structure", href: "#hub-card", meta: "12/12", value: 100 },
          { label: "Types", href: "#hub-card", meta: "3/4", value: 75 },
          { label: "Members", href: "#hub-card", meta: "214/240", value: 89 },
        ]}
      />
      <HubCard
        variant="glow"
        icon={icon}
        {...text}
        links={[
          { label: "Structure", href: "#hub-card", meta: 12 },
          { label: "Types", href: "#hub-card", meta: 4 },
          { label: "Members", href: "#hub-card", meta: 214 },
        ]}
      />
    </div>
  ),
  code: `<HubCard
  icon={<SectionsIcon />}
  title="Sections"
  description="The structure, its types and who is in each"
  links={[
    { label: "Structure", href: "/sections/structure", meta: 12 },
    { label: "Types", href: "/sections/types", meta: 4 },
    { label: "Members", href: "/sections/members", meta: 214 },
  ]}
/>

<HubCard
  variant="progress"
  title="Sections"
  links={[
    { label: "Members", href: "/sections/members", meta: "214/240", value: 89 },
  ]}
/>

<HubCard variant="glow" … />

{/* With a router link */}
<HubCard title="Sections" links={[{ label: "Types", link: <Link to="/sections/types" /> }]} />`,
  props: [
    { name: "title / description / icon", type: "ReactNode", description: "" },
    { name: "links", type: "{ label, href?, link?, meta?, value? }[]", description: "The pages inside the section. `link` takes a router link in place of `href`." },
    { name: "links[].value", type: "number", description: "0 to 100. Draws the small bar in the `progress` look; put the figures in `meta` so they are read out." },
    { name: "variant", type: '"plain" | "progress" | "glow"', default: '"plain"', description: "`glow` is the dark look whose glow follows the pointer." },
  ],
};
