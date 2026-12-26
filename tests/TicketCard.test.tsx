import { describe, expect, test } from "bun:test";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TicketCard } from "../src";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("TicketCard", () => {
  test("is a link with a stub, a body and a default action", () => {
    const out = html(<TicketCard href="/sections" title="Sections" description="Who is in each" stub="12" stubLabel="Sections" meta="12 sections" />);
    expect(out.startsWith("<a ")).toBe(true);
    expect(out).toContain('class="sla-ticket-card"');
    expect(out).toContain('href="/sections"');
    expect(out).toContain('<span class="sla-ticket-card__stub-value">12</span>');
    expect(out).toContain('<span class="sla-ticket-card__stub-label">Sections</span>');
    expect(out).toContain('<span class="sla-ticket-card__description">Who is in each</span>');
    expect(out).toContain("<span>12 sections</span>");
    expect(out).toContain('<span class="sla-ticket-card__action">Open');
  });
  test("action replaces the default words", () => {
    const out = html(<TicketCard href="/s" title="Sections" stub="12" action="Manage" />);
    expect(out).toContain('<span class="sla-ticket-card__action">Manage');
    expect(out).not.toContain(">Open<");
  });
  test("progress adds a clamped, named progressbar", () => {
    const out = html(<TicketCard href="/s" title="Sections" stub="12" progress={-5} progressLabel="214 of 240 people placed" />);
    expect(out).toContain("sla-ticket-card sla-ticket-card--gauge");
    expect(out).toContain('role="progressbar"');
    expect(out).toContain('aria-label="214 of 240 people placed"');
    expect(out).toContain('aria-valuenow="0"');
    expect(out).toContain('class="sla-ticket-card__progress-label" aria-hidden="true">214 of 240 people placed');
  });
  test("without progress there is no bar", () => {
    expect(html(<TicketCard href="/s" title="Sections" stub="12" />)).not.toContain("progressbar");
  });
  test("asChild styles your own link", () => {
    const out = html(<TicketCard asChild title="Sections" stub="12"><a href="/sections" className="mine" /></TicketCard>);
    expect(out).toContain('class="sla-ticket-card mine"');
  });
});
