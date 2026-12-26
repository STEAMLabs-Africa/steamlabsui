import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CardChips } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("CardChips", () => {
  test("renders one chip per item with the value in bold", () => {
    const out = html(<CardChips items={[{ value: 12, label: "sections" }, { value: 4, label: "types" }]} />);
    expect(out.match(/sla-card-chips__chip"/g)?.length).toBe(2);
    expect(out).toContain('<b class="sla-card-chips__value">12</b> sections');
  });
  test("a chip without a value shows only its label", () => {
    const out = html(<CardChips items={[{ label: "No routes yet" }]} />);
    expect(out).not.toContain("sla-card-chips__value");
    expect(out).toContain("No routes yet");
  });
  test("attention tone marks the chip", () => {
    expect(html(<CardChips items={[{ value: 26, label: "unplaced", tone: "attention" }]} />)).toContain("sla-card-chips__chip--attention");
  });
  test("dashed and className reach the root", () => {
    expect(html(<CardChips dashed className="mine" items={[{ label: "x" }]} />)).toContain('class="sla-card-chips sla-card-chips--dashed mine"');
  });
});
