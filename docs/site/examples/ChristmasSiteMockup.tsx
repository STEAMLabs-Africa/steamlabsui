import * as React from "react";
import {
  ChristmasCountdown,
  ChristmasPreview,
  HangingSnowflakes,
  SantaHat,
  SantaHatGraphic,
  Snowfall,
} from "../../../src";
import { Logo } from "../../../src/logo";
import type { Example } from "../types";

/* A stand-in STEAMLabs page wearing every Christmas element at once, each
   with its own switch, so they can be judged together before any goes into
   the website. Order follows the real home page. */

const ELEMENTS = [
  {
    key: "hanging",
    label: "Hanging snowflakes on hover (buttons, nav, footer links)",
  },
  { key: "logoHat", label: "Hat on the header logo" },
  { key: "callUs", label: "Hat on the Call us card" },
  { key: "countdown", label: "Countdown band" },
  { key: "programs", label: "Hat on the programs panel" },
  { key: "footerHat", label: "Hat on the footer logo" },
  { key: "sparkHat", label: "Hat on Spark" },
  { key: "chatHat", label: "Hat on the chat button" },
  { key: "snowfall", label: "Light falling snow" },
] as const;
type Key = (typeof ELEMENTS)[number]["key"];

const FOOTER_LINKS: [string, string[]][] = [
  ["EXPLORE", ["Home", "About", "Programs", "Projects", "Impact"]],
  ["PROGRAMS", ["Innovation Academy", "Elevate Institute", "Showcase Schools"]],
  [
    "PROJECTS",
    ["AI Skilling Program", "STEAMLabs Code Clubs", "Experience AI"],
  ],
];

const pill = (bg: string, fg: string): React.CSSProperties => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "12px 24px",
  borderRadius: 999,
  background: bg,
  color: fg,
  font: "600 15px/1.2 var(--font-body)",
  textDecoration: "none",
  whiteSpace: "nowrap",
});

/** The bulb of the STEAMLabs logo sits at about 38% across and 22% down. */
function LogoHat({ fuel = false }: { fuel?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "24%",
        width: "28%",
        top: "1%",
        transform: "rotate(14deg)",
        transformOrigin: "50% 85%",
        pointerEvents: "none",
        lineHeight: 0,
        ...(fuel
          ? ({ "--jazzberry": "var(--fuel)" } as React.CSSProperties)
          : null),
      }}
    >
      <SantaHatGraphic size={32} style={{ width: "100%", height: "auto" }} />
    </span>
  );
}

/** A plain stand-in for the website's Spark robot. */
function Spark({ hat }: { hat: boolean }) {
  return (
    <div
      style={{ position: "relative", width: 58, height: 66 }}
      title="Spark (stand-in)"
    >
      <div
        style={{
          position: "absolute",
          top: 6,
          left: 3,
          width: 52,
          height: 40,
          borderRadius: 18,
          background: "#fff",
          boxShadow: "0 4px 12px rgba(0,0,0,.18)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "7px 7px 9px",
            borderRadius: 12,
            background: "#14202b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              width: 7,
              height: 9,
              borderRadius: 4,
              background: "var(--fuel)",
            }}
          />
          <span
            style={{
              width: 7,
              height: 9,
              borderRadius: 4,
              background: "var(--fuel)",
            }}
          />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 15,
          width: 28,
          height: 18,
          borderRadius: 9,
          background: "#fff",
          boxShadow: "0 3px 8px rgba(0,0,0,.15)",
        }}
      />
      {hat && (
        <SantaHat
          position="top-center"
          size={36}
          tilt={-12}
          style={{ top: -16 }}
        />
      )}
    </div>
  );
}

function Mockup() {
  const [on, setOn] = React.useState<Record<Key, boolean>>(
    () =>
      Object.fromEntries(ELEMENTS.map((e) => [e.key, true])) as Record<
        Key,
        boolean
      >,
  );
  const [phone, setPhone] = React.useState(false);
  // The docs preview column is narrow; full screen shows the desktop layout at its real width.
  const [full, setFull] = React.useState(false);
  React.useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full]);
  const all = ELEMENTS.every((e) => on[e.key]);
  // Hanging snowflakes for a button: white on green and dark, Pacific Blue on yellow.
  const hang = (tone: "light" | "pacific") =>
    on.hanging && <HangingSnowflakes tone={tone} />;
  // Buttons that carry them keep about 30px clear on the left for the flakes.
  const room: React.CSSProperties = on.hanging ? { paddingLeft: 44 } : {};

  return (
    <ChristmasPreview>
      <div
        style={
          full
            ? {
                position: "fixed",
                inset: 0,
                zIndex: 1000,
                overflow: "auto",
                padding: "20px 24px 40px",
                background: "#f3efe2",
                color: "#222",
              }
            : { color: "#222" }
        }
      >
        {/* Switches */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "8px 20px",
            marginBottom: 16,
            font: "14px/1.4 var(--font-body)",
          }}
        >
          {ELEMENTS.map((e) => (
            <label
              key={e.key}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={on[e.key]}
                onChange={() => setOn((s) => ({ ...s, [e.key]: !s[e.key] }))}
              />
              {e.label}
            </label>
          ))}
          <button
            type="button"
            onClick={() =>
              setOn(
                Object.fromEntries(
                  ELEMENTS.map((e) => [e.key, !all]),
                ) as Record<Key, boolean>,
              )
            }
            style={{
              border: "1px solid #cfc7a6",
              background: "#fff",
              color: "#222",
              borderRadius: 999,
              padding: "4px 12px",
              cursor: "pointer",
              font: "600 13px var(--font-body)",
            }}
          >
            {all ? "All off" : "All on"}
          </button>
          <button
            type="button"
            onClick={() => setFull((f) => !f)}
            style={{
              border: 0,
              background: "var(--clover)",
              color: "#fff",
              borderRadius: 999,
              padding: "5px 14px",
              cursor: "pointer",
              font: "600 13px var(--font-body)",
            }}
          >
            {full ? "Close full screen (Esc)" : "Full screen"}
          </button>
          <span
            style={{
              display: "inline-flex",
              border: "1px solid #cfc7a6",
              borderRadius: 999,
              overflow: "hidden",
              background: "#fff",
            }}
          >
            {(["Desktop", "Phone"] as const).map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={(w === "Phone") === phone}
                onClick={() => setPhone(w === "Phone")}
                style={{
                  border: 0,
                  padding: "4px 14px",
                  cursor: "pointer",
                  font: "600 13px var(--font-body)",
                  background:
                    (w === "Phone") === phone ? "var(--clover)" : "transparent",
                  color: (w === "Phone") === phone ? "#fff" : "#222",
                }}
              >
                {w}
              </button>
            ))}
          </span>
        </div>

        {/* The stand-in site */}
        <div
          style={{
            position: "relative",
            maxWidth: phone ? 390 : 1100,
            margin: "0 auto",
            borderRadius: 14,
            // clip, not hidden: hidden would stop Spark and the chat button sticking to the bottom.
            overflow: "clip",
            background: "#fff",
            color: "#222",
            boxShadow: "0 10px 30px rgba(0,0,0,.14)",
            font: "15px/1.5 var(--font-body)",
          }}
        >
          {on.snowfall && <Snowfall contained count={40} />}

          {/* Header */}
          <header
            style={{
              position: "relative",
              zIndex: 3,
              height: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: phone ? "0 16px" : "0 28px",
              background: "#fff",
              borderBottom: "1px solid var(--hampton)",
            }}
          >
            <span
              style={{ position: "relative", display: "block", lineHeight: 0 }}
            >
              <Logo width={phone ? 70 : 88} />
              {on.logoHat && <LogoHat />}
            </span>
            {!phone && (
              <nav
                style={{
                  display: "flex",
                  alignSelf: "stretch",
                  gap: 26,
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {[
                  "About",
                  "Programs",
                  "Impact",
                  "Projects",
                  "Get involved",
                ].map((label) => (
                  // Each link is the full height of the bar, so the flakes
                  // hang in the space above the word.
                  <a
                    key={label}
                    href="#christmas-site-mockup"
                    onClick={(e) => e.preventDefault()}
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 4px",
                      color: "inherit",
                      textDecoration: "none",
                    }}
                  >
                    {label}
                    {on.hanging && (
                      <HangingSnowflakes
                        tone="pacific"
                        align="center"
                        size={12}
                      />
                    )}
                  </a>
                ))}
              </nav>
            )}
            {phone ? (
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  border: "1.5px solid var(--hampton)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 20,
                }}
              >
                ☰
              </span>
            ) : (
              <a
                style={{
                  ...pill("var(--clover)", "#fff"),
                  borderRadius: 10,
                  padding: "10px 20px",
                  fontSize: 14,
                  ...room,
                }}
              >
                Contact Us →{hang("light")}
              </a>
            )}
          </header>

          {/* Hero */}
          <section
            style={{
              position: "relative",
              padding: phone ? "64px 16px 140px" : "96px 40px 140px",
              background: "linear-gradient(135deg, #0A1428, #1b2c4e)",
              color: "#fff",
              textAlign: "right",
            }}
          >
            <div style={{ color: "var(--hampton)", fontSize: 15 }}>
              Igniting Young Minds
            </div>
            <div
              style={{
                margin: "8px 0 0",
                font: `800 ${phone ? 34 : 52}px/1.08 var(--font-display, var(--font-body))`,
              }}
            >
              Building Africa’s
              <br />
              Learning Ecosystem.
            </div>
            <p
              style={{ margin: "16px 0 0 auto", maxWidth: 460, opacity: 0.85 }}
            >
              Equipping learners, educators and schools through AI, STEAM,
              digital learning and innovation ecosystems.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "flex-end",
                gap: 16,
                marginTop: 30,
              }}
            >
              <a style={{ ...pill("var(--fuel)", "#222"), ...room }}>
                Enter ecosystem →{hang("pacific")}
              </a>
              <a style={{ ...pill("var(--clover)", "#fff"), ...room }}>
                About STEAMLabs{hang("light")}
              </a>
            </div>
            {/* Call us card */}
            <div
              style={{
                position: "absolute",
                right: phone ? 16 : 40,
                bottom: 28,
                zIndex: 4,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "18px 18px",
                borderRadius: 14,
                background: "#fff",
                color: "#222",
                boxShadow: "6px 6px 0 var(--hampton)",
                textAlign: "left",
              }}
            >
              {on.callUs && <SantaHat position="top-left" size={30} />}
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  background: "var(--clover)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                ☎
              </span>
              <span style={{ fontSize: 14, lineHeight: 1.3 }}>
                Call us
                <br />
                <b>+254 719 802 466</b>
              </span>
            </div>
          </section>

          {/* Countdown band */}
          {on.countdown && <ChristmasCountdown mode="countdown" />}

          {/* Programs */}
          <section
            style={{
              position: "relative",
              padding: phone ? "56px 16px" : "64px 40px",
              background: "color-mix(in oklch, var(--hampton) 40%, white)",
            }}
          >
            <div
              style={{
                textAlign: "center",
                color: "var(--clover)",
                fontWeight: 700,
                letterSpacing: ".1em",
                fontSize: 13,
              }}
            >
              OUR PROGRAMS
            </div>
            <div
              style={{
                textAlign: "center",
                margin: "8px 0 32px",
                font: `800 ${phone ? 26 : 34}px/1.15 var(--font-body)`,
              }}
            >
              Pathways for learners, educators and schools
            </div>
            <div
              style={{ position: "relative", maxWidth: 760, margin: "0 auto" }}
            >
              {on.programs && <SantaHat position="top-right" size={40} />}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 26,
                  padding: phone ? "36px 20px" : "48px 32px",
                  borderRadius: 20,
                  background: "var(--fuel)",
                  transform: "rotate(-1deg)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    font: `800 ${phone ? 26 : 34}px/1.15 var(--font-body)`,
                  }}
                >
                  We offer Future Ready Programs
                </div>
                <a
                  style={{
                    ...pill("var(--clover)", "#fff"),
                    borderRadius: 20,
                    padding: "14px 28px",
                    letterSpacing: ".04em",
                    fontSize: 13,
                    ...room,
                  }}
                >
                  EXPLORE ALL PROGRAMS →{hang("light")}
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer
            style={{
              position: "relative",
              padding: phone ? "56px 16px 120px" : "64px 40px 120px",
              background: "var(--jazzberry)",
              color: "#fff",
            }}
          >
            <span
              style={{
                position: "relative",
                display: "inline-block",
                lineHeight: 0,
              }}
            >
              <Logo variant="white" width={phone ? 96 : 120} />
              {on.footerHat && <LogoHat fuel />}
            </span>
            <p style={{ maxWidth: 360, margin: "18px 0 0" }}>
              Innovation, AI and STEAM learning for Africa. Learners. Educators.
              Schools.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: phone
                  ? "1fr 1fr"
                  : "repeat(3, max-content)",
                gap: phone ? 20 : "0 80px",
                marginTop: 36,
              }}
            >
              {FOOTER_LINKS.map(([title, links]) => (
                <div key={title}>
                  <div
                    style={{
                      color: "var(--fuel)",
                      fontWeight: 700,
                      fontSize: 12,
                      letterSpacing: ".14em",
                      marginBottom: 12,
                    }}
                  >
                    {title}
                  </div>
                  {links.map((label) => (
                    <div key={label} style={{ marginBottom: 10 }}>
                      {/* Text links: the flakes hang just past the end of the word. */}
                      <a
                        href="#christmas-site-mockup"
                        onClick={(e) => e.preventDefault()}
                        style={{
                          position: "relative",
                          display: "inline-block",
                          color: "#fff",
                          textDecoration: "none",
                          fontSize: 14,
                        }}
                      >
                        {label}
                        {on.hanging && (
                          <HangingSnowflakes
                            tone="light"
                            align="after"
                            size={11}
                          />
                        )}
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </footer>

          {/* Spark and the chat button float over the page's bottom corners. */}
          <div style={{ position: "sticky", bottom: 0, height: 0, zIndex: 8 }}>
            <div
              style={{
                position: "absolute",
                left: phone ? 12 : 20,
                right: phone ? 12 : 20,
                bottom: 14,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                pointerEvents: "none",
              }}
            >
              <Spark hat={on.sparkHat} />
              <span
                style={{
                  ...pill("var(--fuel)", "#222"),
                  boxShadow: "0 6px 16px rgba(0,0,0,.2)",
                  padding: phone ? "14px" : "14px 20px",
                }}
              >
                💬{!phone && " Chat with us"}
                {on.chatHat && <SantaHat position="top-right" size={28} />}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ChristmasPreview>
  );
}

export const example: Example = {
  id: "christmas-site-mockup",
  name: "Christmas site mockup",
  category: "Seasonal",
  summary:
    "Every Christmas element on a stand-in STEAMLabs page at once, in the order of the real home page, each with its own switch and a desktop or phone width. For choosing what goes on the website.",
  render: () => <Mockup />,
  code: `{/* Inside any relative button or link: hidden until hovered or focused. */}
<a className="cta" style={{ position: "relative", paddingLeft: 44 }}>
  Enter ecosystem →
  <HangingSnowflakes tone="pacific" />
</a>

{/* A nav link: over the middle of the word */}
<a style={{ position: "relative" }}>
  About
  <HangingSnowflakes tone="pacific" align="center" size={12} />
</a>

{/* A text link: just past the end of the word */}
<a style={{ position: "relative" }}>
  Innovation Academy
  <HangingSnowflakes align="after" size={11} />
</a>`,
  props: [
    {
      name: "HangingSnowflakes tone",
      type: '"light" | "pacific"',
      default: '"light"',
      description:
        "White for green, Jazzberry and dark grounds; Pacific Blue for yellow and white ones.",
    },
    {
      name: "HangingSnowflakes align",
      type: '"start" | "center" | "after"',
      default: '"start"',
      description:
        "Inside the left edge (leave about 30px of left padding), over the middle, or just past the right edge.",
    },
    {
      name: "HangingSnowflakes size",
      type: "number",
      default: "14",
      description: "Width of the larger flake in px.",
    },
  ],
  notes:
    "Hover the buttons, the nav links and the footer links to see the hanging snowflakes. `HangingSnowflakes` must be a direct child of the element it hangs from. It is not shown on touch screens, where there is no hover, and is still for reduced motion. Spark is a plain stand-in here; the real robot lives in the website. Everything else on this page is already in the library.",
  ground: "subtle",
};
