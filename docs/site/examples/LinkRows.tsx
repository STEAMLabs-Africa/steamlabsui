import * as React from "react";
import { AvatarGroup, Icon, LinkRows } from "../../../src";
import type { Example } from "../types";

const icon = (name: "menu" | "check" | "search") => <Icon name={name} />;
const people = [{ name: "Amina Wanjiru" }, { name: "Kwame Mensah" }, { name: "Lindiwe Dube" }];

export const example: Example = {
  id: "link-rows",
  name: "LinkRows",
  category: "Data display",
  summary: "One grouped list of drill-down rows. Denser than a grid of cards and faster to scan when a hub has many sections.",
  ground: "subtle",
  render: () => (
    <div className="demo-grid">
      <LinkRows
        items={[
          { title: "Sections", description: "Structure, types, members", icon: icon("menu"), trailing: 12, href: "#link-rows" },
          { title: "Staff", description: "Teachers and support staff", icon: icon("check"), trailing: 38, href: "#link-rows" },
          { title: "Learners", description: "Enrolment and records", icon: icon("search"), trailing: 240, href: "#link-rows" },
        ]}
      />
      <LinkRows
        variant="tonal"
        items={[
          { title: "Sections", description: "12 in 4 types", icon: icon("menu"), trailing: <AvatarGroup people={people} size={28} />, href: "#link-rows" },
          { title: "Staff", description: "38 in 6 departments", icon: icon("check"), trailing: <AvatarGroup people={people.slice(1)} size={28} />, href: "#link-rows" },
          { title: "Learners", description: "240 enrolled", icon: icon("search"), trailing: <AvatarGroup people={people} size={28} />, href: "#link-rows" },
        ]}
      />
    </div>
  ),
  code: `<LinkRows
  items={[
    { title: "Sections", description: "Structure, types, members", icon: <SectionsIcon />, trailing: 12, href: "/sections" },
    { title: "Staff", description: "Teachers and support staff", icon: <StaffIcon />, trailing: 38, href: "/staff" },
  ]}
/>

<LinkRows
  variant="tonal"
  items={[
    { title: "Sections", description: "12 in 4 types", trailing: <AvatarGroup people={members} size={28} />, href: "/sections" },
  ]}
/>`,
  props: [
    { name: "items", type: "{ title, description?, icon?, trailing?, href?, link? }[]", description: "One row each. `link` takes a router link in place of `href`." },
    { name: "items[].trailing", type: "ReactNode", description: "A current value, badge or AvatarGroup on the right." },
    { name: "variant", type: '"plain" | "tonal"', default: '"plain"', description: "`tonal` sets each row on its own Hampton segment." },
  ],
};
