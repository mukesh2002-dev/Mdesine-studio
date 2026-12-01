/**
 * Shared Open Graph card used by every generated social image.
 *
 * Centralised so the homepage, service pages and blog articles all produce
 * visually identical 1200x630 cards — the only differences are the headline
 * and eyebrow text. Keeping this in one place means a palette change happens
 * once, not in six route files.
 *
 * Text is deliberately ASCII-only: the default font bundled with `next/og`
 * may not carry glyphs like the middle dot, and a missing glyph renders as a
 * tofu box in the exported PNG.
 */
export type OgCardOptions = {
  eyebrow: string;
  headline: string;
  subhead: string;
  footer?: string;
};

export function ogCard({
  eyebrow,
  headline,
  subhead,
  footer = "Architectural | Interior | Structural | Vastu | 3D | Turnkey",
}: OgCardOptions) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#061224",
        padding: "64px 72px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-180px",
          right: "-140px",
          width: "620px",
          height: "620px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217,83,30,0.55) 0%, rgba(217,83,30,0) 70%)",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "8px",
          backgroundColor: "#D9531E",
          display: "flex",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            backgroundColor: "#D9531E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            fontWeight: 700,
            color: "#061224",
          }}
        >
          M
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: "30px",
              fontWeight: 700,
              letterSpacing: "3px",
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            M Design Studio
          </span>
          <span style={{ fontSize: "20px", color: "#94A3B8" }}>{eyebrow}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <span
          style={{
            fontSize: headline.length > 46 ? "56px" : "68px",
            fontWeight: 700,
            lineHeight: 1.12,
            color: "#FFFFFF",
          }}
        >
          {headline}
        </span>
        <span style={{ fontSize: "30px", color: "#CBD5E1", lineHeight: 1.4 }}>
          {subhead}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(148,163,184,0.35)",
          paddingTop: "26px",
        }}
      >
        <span style={{ fontSize: "24px", color: "#94A3B8" }}>{footer}</span>
        <span
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#D9531E",
            letterSpacing: "0.5px",
          }}
        >
          www.mdesignarchitect.in
        </span>
      </div>
    </div>
  );
}
