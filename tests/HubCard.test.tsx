import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HubCard } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const links = [
  { label: "Structure", href: "/structure", meta: "12/12", value: 100 },
  { label: "Members", href: "/members", meta: "214/240", value: 140 },
];

describe("HubCard", () => {
  test("has a heading, a description and one link per page", () => {
    const out = html(<HubCard title="Sections" description="Who is in each" icon={<i>i</i>} links={links} />);
    expect(out).toContain('<h3 class="sla-hub-card__title">Sections</h3>');
    expect(out).toContain('<p class="sla-hub-card__description">Who is in each</p>');
    expect(out).toContain('<span class="sla-hub-card__icon"><i>i</i></span>');
    expect(out).toContain('<a href="/structure" class="sla-hub-card__link">');
    expect(out.match(/sla-hub-card__link"/g)?.length).toBe(2);
    expect(out).toContain('<span class="sla-hub-card__meta">12/12</span>');
  });
  test("plain shows no bars", () => {
    expect(html(<HubCard title="Sections" links={links} />)).not.toContain("sla-hub-card__bar");
  });
  test("progress draws a clamped bar on each link with a value", () => {
    const out = html(<HubCard title="Sections" variant="progress" links={links} />);
    expect(out).toContain("sla-hub-card--progress");
    expect(out.match(/sla-hub-card__bar"/g)?.length).toBe(2);
    expect(out).toContain('style="width:100%"');
    expect(out).not.toContain("width:140%");
  });
  test("glow sets its class", () => {
    expect(html(<HubCard title="Sections" variant="glow" links={links} />)).toContain("sla-hub-card--glow");
  });
  test("a link element is styled in place of href", () => {
    const out = html(<HubCard title="Sections" links={[{ label: "Types", link: <a href="/types" data-router="yes" /> }]} />);
    expect(out).toContain('data-router="yes"');
    expect(out).toContain('class="sla-hub-card__link"');
    expect(out).toContain("Types");
  });
});
