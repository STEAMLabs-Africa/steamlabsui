import * as React from "react";
import { AvatarGroup, Icon, LinkCard, Progress, TileGrid } from "../../../src";
import type { Example } from "../types";

const icon = <Icon name="menu" size={20} />;
const text = { title: "Sections", description: "The structure, its types and who is in each" };
const chips = [{ value: 12, label: "sections" }, { value: 4, label: "types" }];
const people = [{ name: "Amina Wanjiru" }, { name: "Kwame Mensah" }, { name: "Lindiwe Dube" }, { name: "Tendai Moyo" }];
const staff = [{ name: "Zainab Bello" }, { name: "Yusuf Ali" }, { name: "Tendai Moyo" }];
const faces = (list: { name: string }[], caption: string) => (
  <>
    <AvatarGroup people={list} size={28} />
    {caption}
  </>
);

export const examples: Example[] = [
  {
    id: "link-card",
    name: "LinkCard",
    category: "Data display",
    summary:
      "A card that opens one section of an app. It can carry value chips and a footer, so people see where the section stands before they open it. Ten looks share one set of props.",
    ground: "subtle",
    render: () => (
      <div className="demo-grid" style={{ alignItems: "start" }}>
        <LinkCard href="#link-card" {...text} chips={chips} footer={faces(people, "214 people")} />
        <LinkCard href="#link-card" variant="reveal" icon={icon} title="Sections" description="Structure, types, members" />
        <LinkCard href="#link-card" variant="tonal" icon={icon} {...text} />
        <LinkCard href="#link-card" variant="elevated" icon={icon} {...text} action="Manage" />
        <LinkCard href="#link-card" variant="footer" {...text} action="Open sections" />
        <LinkCard href="#link-card" variant="glow" icon={icon} {...text} />
        <LinkCard href="#link-card" variant="bold" icon={icon} {...text} />
        <div style={{ padding: 20, borderRadius: 14, background: "var(--secondary)" }}>
          <LinkCard href="#link-card" variant="glass" icon={icon} {...text} />
        </div>
        <LinkCard href="#link-card" variant="clay" icon={icon} {...text} />
        <LinkCard href="#link-card" variant="mono" eyebrow="Settings / 03" {...text} footer="12 sections · 4 types" />
      </div>
    ),
    code: `<LinkCard
  href="/sections"
  title="Sections"
  description="The structure, its types and who is in each"
  chips={[{ value: 12, label: "sections" }, { value: 4, label: "types" }]}
  footer={<><AvatarGroup people={members} size={28} />214 people</>}
/>

<LinkCard variant="reveal" icon={<SectionsIcon />} title="Sections" description="Structure, types, members" href="/sections" />
<LinkCard variant="tonal" icon={<SectionsIcon />} … />
<LinkCard variant="elevated" action="Manage" … />
<LinkCard variant="footer" action="Open sections" … />
<LinkCard variant="glow" … />
<LinkCard variant="bold" … />
<LinkCard variant="glass" … />   {/* set it over colour */}
<LinkCard variant="clay" … />
<LinkCard variant="mono" eyebrow="Settings / 03" footer="12 sections · 4 types" … />

{/* With a router link */}
<LinkCard asChild title="Sections"><Link to="/sections" /></LinkCard>`,
    props: [
      { name: "title / description / icon", type: "ReactNode", description: "" },
      { name: "variant", type: '"outlined" | "reveal" | "tonal" | "elevated" | "footer" | "glow" | "bold" | "glass" | "clay" | "mono"', default: '"outlined"', description: "The look. Use one per grid." },
      { name: "eyebrow", type: "ReactNode", description: "A small label above the title." },
      { name: "chips", type: "CardChip[]", description: "Value chips under the description." },
      { name: "action", type: "ReactNode", description: "The words of an action row, with an arrow. Used by `elevated` and `footer`." },
      { name: "footer", type: "ReactNode", description: "A last row under a divider: an AvatarGroup, a date, a Progress bar." },
      { name: "empty", type: "boolean", default: "false", description: "Dashed outline for a section with nothing set up yet." },
      { name: "asChild", type: "boolean", default: "false", description: "Wrap your router link." },
    ],
    notes:
      "`reveal` shows its chevron only on hover or focus (always on touch screens). `glow` follows the pointer. `glass` needs colour behind it to read as glass, so keep it to one highlighted card.",
  },
  {
    id: "link-card-hub",
    name: "LinkCard as a hub page",
    category: "Data display",
    summary:
      "Six outlined LinkCards in a TileGrid. The footer takes whatever fits the section: people, a next date or a progress bar. The last card shows the empty state.",
    ground: "subtle",
    render: () => (
      <TileGrid>
        <LinkCard href="#link-card-hub" {...text} chips={chips} footer={faces(people, "214 people")} />
        <LinkCard
          href="#link-card-hub"
          title="Staff"
          description="Teachers, support staff and what each can access"
          chips={[{ value: 38, label: "staff" }, { value: 6, label: "departments" }]}
          footer={faces(staff, "38 people")}
        />
        <LinkCard
          href="#link-card-hub"
          title="Learners"
          description="Enrolment, guardians and learner records"
          chips={[{ value: 240, label: "learners" }, { value: 26, label: "unplaced", tone: "attention" }]}
          footer={faces(people, "240 enrolled")}
        />
        <LinkCard
          href="#link-card-hub"
          title="Calendar"
          description="Terms, holidays and the weekly timetable"
          chips={[{ value: 3, label: "terms" }, { value: 12, label: "holidays" }]}
          footer="Term 1 opens 5 Jan"
        />
        <LinkCard
          href="#link-card-hub"
          title="Fees"
          description="Fee structures, invoices and payment status"
          chips={[{ value: 3, label: "fee plans" }, { value: 186, label: "paid" }]}
          footer={<Progress value={78} label="Fees collected" showValue />}
        />
        <LinkCard
          href="#link-card-hub"
          empty
          title="Transport"
          description="Routes, vehicles and pick-up points"
          chips={[{ label: "No routes yet" }]}
          footer={
            <>
              <Icon name="plus" />
              Set up transport
            </>
          }
        />
      </TileGrid>
    ),
    code: `<TileGrid>
  <LinkCard
    href="/sections"
    title="Sections"
    description="The structure, its types and who is in each"
    chips={[{ value: 12, label: "sections" }, { value: 4, label: "types" }]}
    footer={<><AvatarGroup people={members} size={28} />214 people</>}
  />
  <LinkCard
    href="/learners"
    title="Learners"
    description="Enrolment, guardians and learner records"
    chips={[{ value: 240, label: "learners" }, { value: 26, label: "unplaced", tone: "attention" }]}
    footer={<><AvatarGroup people={learners} size={28} />240 enrolled</>}
  />
  <LinkCard
    href="/fees"
    title="Fees"
    description="Fee structures, invoices and payment status"
    chips={[{ value: 3, label: "fee plans" }, { value: 186, label: "paid" }]}
    footer={<Progress value={78} label="Fees collected" showValue />}
  />
  <LinkCard
    href="/transport"
    empty
    title="Transport"
    description="Routes, vehicles and pick-up points"
    chips={[{ label: "No routes yet" }]}
    footer={<><Icon name="plus" />Set up transport</>}
  />
</TileGrid>`,
    notes:
      "Cards in a row stretch to the same height and their footers line up. Keep to two chips: a third wraps to a second line and breaks the row. Past about nine cards, give each one an icon so titles are not the only way to tell them apart.",
  },
];
