import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LinkCard } from "../src";
import type { LinkCardVariant } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("LinkCard", () => {
  test("is a link with the outlined look by default", () => {
    const out = html(<LinkCard href="/sections" title="Sections" description="Who is in each" />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-link-card sla-link-card--outlined"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-link-card__title">Sections</span>');
    expect(out).toContain('<span class="sla-link-card__description">Who is in each</span>');
  });
  test("every variant sets its class", () => {
    const variants: LinkCardVariant[] = ["outlined", "reveal", "tonal", "elevated", "footer", "glow", "bold", "glass", "clay", "mono"];
    for (const v of variants) expect(html(<LinkCard href="/s" title="Sections" variant={v} />)).toContain(`sla-link-card--${v}`);
  });
  test("icon, eyebrow, chips, action and footer render their parts", () => {
    const out = html(
      <LinkCard
        href="/s"
        title="Sections"
        icon={<i>i</i>}
        eyebrow="Settings / 03"
        chips={[{ value: 12, label: "sections" }]}
        action="Open sections"
        footer="214 people"
      />,
    );
    expect(out).toContain('<span class="sla-link-card__icon"><i>i</i></span>');
    expect(out).toContain('<span class="sla-link-card__eyebrow">Settings / 03</span>');
    expect(out).toContain("sla-card-chips sla-link-card__chips");
    expect(out).toContain('<span class="sla-link-card__action">Open sections');
    expect(out).toContain('<span class="sla-link-card__footer">214 people</span>');
  });
  test("mono swaps the chevron for an up-right arrow", () => {
    expect(html(<LinkCard href="/s" title="Sections" variant="mono" />)).toContain("M7 17 17 7M7 7h10v10");
    expect(html(<LinkCard href="/s" title="Sections" />)).toContain("m9 18 6-6-6-6");
  });
  test("empty dashes the card and its chips", () => {
    const out = html(<LinkCard href="/s" title="Transport" empty chips={[{ label: "No routes yet" }]} />);
    expect(out).toContain("sla-link-card--empty");
    expect(out).toContain("sla-card-chips--dashed");
  });
  test("asChild styles your own link and keeps its props", () => {
    const out = html(
      <LinkCard asChild title="Sections">
        <a href="/sections" className="mine" data-router="yes" />
      </LinkCard>,
    );
    expect(out).toContain('class="sla-link-card sla-link-card--outlined mine"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('data-router="yes"');
    expect(out).toContain("Sections");
    expect(out.match(/<a /g)?.length).toBe(1);
  });
});
