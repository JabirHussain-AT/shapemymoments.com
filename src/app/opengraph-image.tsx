import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ShapeMyMoment — Weddings, Events, Photography, Videography, Mehndi & More South India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0d0b12 0%, #1a0f2e 50%, #0d0b12 100%)",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "rgba(91,58,143,0.25)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "rgba(91,58,143,0.18)",
          }}
        />

        {/* Category pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "rgba(91,58,143,0.35)",
            border: "1px solid rgba(91,58,143,0.6)",
            borderRadius: 999,
            padding: "10px 28px",
            marginBottom: 32,
          }}
        >
          <span style={{ color: "#c4a8ff", fontSize: 18, fontWeight: 600, letterSpacing: "0.12em" }}>
            WEDDING · ENGAGEMENT · EVENTS · SOUTH INDIA
          </span>
        </div>

        {/* Brand name */}
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            textAlign: "center",
          }}
        >
          ShapeMyMoment
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 32,
            color: "#c4a8ff",
            marginTop: 20,
            textAlign: "center",
            maxWidth: 860,
            lineHeight: 1.4,
          }}
        >
          You Enjoy the Moment. We Handle Everything Else.
        </div>

        {/* Divider */}
        <div
          style={{
            width: 100,
            height: 3,
            background: "linear-gradient(90deg, transparent, #7c4dbe, transparent)",
            marginTop: 36,
            marginBottom: 36,
          }}
        />

        {/* Sub-line */}
        <div
          style={{
            fontSize: 21,
            color: "rgba(255,255,255,0.65)",
            textAlign: "center",
            maxWidth: 1000,
          }}
        >
          Weddings · Engagements · Birthday Surprises · Photography · Videography · Mehndi · Makeup · Decor · Rentals
        </div>

        {/* URL badge */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 60,
            fontSize: 18,
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.06em",
          }}
        >
          shapemymoment.com
        </div>
      </div>
    ),
    { ...size }
  );
}
