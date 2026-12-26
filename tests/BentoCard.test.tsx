import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BentoCard } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const group = (caption: string) => ({ people: [{ name: "Amina Wanjiru" }, { name: "Kwame Mensah" }], caption });

describe("BentoCard", () => {
  test("is a link with a title and description", () => {
    const out = html(<BentoCard href="/sections" title="Sections" description="Who is in each" />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-bento-card"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-bento-card__title">Sections</span>');
    expect(out).toContain('<span class="sla-bento-card__description">Who is in each</span>');
  });
  test("the default preview is a sketch hidden from screen readers", () => {
    const out = html(<BentoCard href="/s" title="Sections" />);
    expect(out).toContain('class="sla-bento-card__art sla-bento-card__art--bars" aria-hidden="true"');
    expect(out.match(/sla-bento-card__bar /g)?.length).toBe(4);
  });
  test("groups draw up to three sets of people with captions", () => {
    const out = html(<BentoCard href="/s" title="Sections" groups={[group("18 people"), group("22 people"), group("16 people"), group("9 people")]} />);
    expect(out.match(/sla-bento-card__group"/g)?.length).toBe(3);
    expect(out).toContain('aria-label="Amina Wanjiru"');
    expect(out).toContain('<span class="sla-bento-card__caption">18 people</span>');
    expect(out).not.toContain("9 people");
    expect(out).not.toContain("sla-bento-card__art--bars");
  });
  test("preview replaces the built-in drawing", () => {
    const out = html(<BentoCard href="/s" title="Sections" preview={<img src="/map.png" alt="Map" />} groups={[group("18 people")]} />);
    expect(out).toContain('<span class="sla-bento-card__art"><img src="/map.png" alt="Map"/></span>');
    expect(out).not.toContain("sla-bento-card__group");
  });
  test("asChild styles your own link", () => {
    const out = html(<BentoCard asChild title="Sections"><a href="/sections" className="mine" /></BentoCard>);
    expect(out).toContain('class="sla-bento-card mine"');
  });
});
