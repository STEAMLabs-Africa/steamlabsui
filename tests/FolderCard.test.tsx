import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FolderCard } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("FolderCard", () => {
  test("is a link with a tab, title and description", () => {
    const out = html(<FolderCard href="/sections" title="Sections" description="Who is in each" tab="12 inside" />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-folder-card"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-folder-card__tab">12 inside</span>');
    expect(out).toContain('<span class="sla-folder-card__title">Sections</span>');
    expect(out).toContain('<span class="sla-folder-card__description">Who is in each</span>');
  });
  test("without chips the pages are decoration, hidden from screen readers", () => {
    const out = html(<FolderCard href="/s" title="Sections" />);
    expect(out).toContain('<span class="sla-folder-card__sheet" aria-hidden="true"></span>');
    expect(out).not.toContain("sla-folder-card--sheet");
  });
  test("chips go on a page that screen readers can read", () => {
    const out = html(<FolderCard href="/s" title="Sections" chips={[{ value: 12, label: "sections" }]} />);
    expect(out).toContain("sla-folder-card sla-folder-card--sheet");
    expect(out).toContain('<span class="sla-folder-card__sheet"><span class="sla-card-chips">');
  });
  test("asChild styles your own link", () => {
    const out = html(<FolderCard asChild title="Sections"><a href="/sections" className="mine" /></FolderCard>);
    expect(out).toContain('class="sla-folder-card mine"');
  });
});
