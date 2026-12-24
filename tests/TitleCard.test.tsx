import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TitleCard } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("TitleCard", () => {
  test("is a link with the fill look by default", () => {
    const out = html(<TitleCard href="/sections" title="Sections" description="Who is in each" eyebrow="03" meta="12 sections" />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-title-card"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-title-card__eyebrow">03</span>');
    expect(out).toContain('<span class="sla-title-card__title">Sections</span>');
    expect(out).toContain('<span class="sla-title-card__description">Who is in each</span>');
    expect(out).toContain('<span class="sla-title-card__meta">12 sections</span>');
    expect(out).toContain("M5 12h14m-7-7 7 7-7 7");
  });
  test("mono sets its class and an up-right arrow", () => {
    const out = html(<TitleCard href="/s" title="Sections" variant="mono" />);
    expect(out).toContain("sla-title-card sla-title-card--mono");
    expect(out).toContain("M7 17 17 7M7 7h10v10");
  });
  test("description and meta are left out when not given", () => {
    const out = html(<TitleCard href="/s" title="Sections" />);
    expect(out).not.toContain("sla-title-card__description");
    expect(out).not.toContain("sla-title-card__meta");
  });
  test("asChild styles your own link", () => {
    const out = html(<TitleCard asChild title="Sections"><a href="/sections" className="mine" /></TitleCard>);
    expect(out).toContain('class="sla-title-card mine"');
  });
});
