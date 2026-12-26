import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StatCard } from "../src";
import type { StatCardVariant } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("StatCard", () => {
  test("is a link showing value, label and detail", () => {
    const out = html(<StatCard href="/sections" value="12" label="Sections" detail="4 types" icon={<i>i</i>} />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-stat-card sla-stat-card--number"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-stat-card__value">12</span>');
    expect(out).toContain('<span class="sla-stat-card__icon"><i>i</i></span>Sections');
    expect(out).toContain('<span class="sla-stat-card__detail">4 types</span>');
  });
  test("every variant sets its class", () => {
    const variants: StatCardVariant[] = ["number", "tile", "gauge", "row", "bold"];
    for (const v of variants) expect(html(<StatCard href="/s" value="12" label="Sections" variant={v} />)).toContain(`sla-stat-card--${v}`);
  });
  test("gauge exposes a clamped progressbar named after the label", () => {
    const out = html(<StatCard href="/s" variant="gauge" value="214" label="Sections" progress={140} />);
    expect(out).toContain('role="progressbar"');
    expect(out).toContain('aria-label="Sections"');
    expect(out).toContain('aria-valuenow="100"');
    expect(out).toContain('style="width:100%"');
  });
  test("progress is ignored outside the gauge look", () => {
    expect(html(<StatCard href="/s" value="12" label="Sections" progress={50} />)).not.toContain("progressbar");
  });
  test("row adds the reveal arrow", () => {
    expect(html(<StatCard href="/s" variant="row" value="12" label="Sections" />)).toContain("sla-stat-card__arrow");
    expect(html(<StatCard href="/s" value="12" label="Sections" />)).not.toContain("sla-stat-card__arrow");
  });
  test("asChild styles your own link", () => {
    const out = html(<StatCard asChild value="12" label="Sections"><a href="/sections" className="mine" /></StatCard>);
    expect(out).toContain('class="sla-stat-card sla-stat-card--number mine"');
    expect(out).toContain('href="/sections"');
  });
});
