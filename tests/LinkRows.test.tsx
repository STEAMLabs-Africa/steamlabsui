import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LinkRows } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("LinkRows", () => {
  test("is a list whose rows are links", () => {
    const out = html(<LinkRows items={[{ title: "Sections", description: "Structure, types, members", href: "/sections" }, { title: "Staff", href: "/staff" }]} />);
    expect(out.startsWith('<ul class="sla-link-rows">')).toBe(true);
    expect(out.match(/<li class="sla-link-rows__item">/g)?.length).toBe(2);
    expect(out).toContain('<a href="/sections" class="sla-link-rows__row">');
    expect(out).toContain('<span class="sla-link-rows__description">Structure, types, members</span>');
  });
  test("icon and trailing render their parts", () => {
    const out = html(<LinkRows items={[{ title: "Sections", href: "/s", icon: <i>i</i>, trailing: 12 }]} />);
    expect(out).toContain('<span class="sla-link-rows__icon"><i>i</i></span>');
    expect(out).toContain('<span class="sla-link-rows__trailing">12</span>');
  });
  test("tonal sets its class", () => {
    expect(html(<LinkRows variant="tonal" items={[{ title: "Sections", href: "/s" }]} />)).toContain("sla-link-rows sla-link-rows--tonal");
  });
  test("a link element is styled in place of href", () => {
    const out = html(<LinkRows items={[{ title: "Sections", link: <a href="/sections" data-router="yes" /> }]} />);
    expect(out).toContain('data-router="yes"');
    expect(out).toContain('class="sla-link-rows__row"');
  });
});
