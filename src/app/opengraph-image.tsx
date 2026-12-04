import { ImageResponse } from "next/og";

export const alt = "Bacchi · Sommelier & horecagids";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4efe6",
          color: "#16120f",
          padding: "72px 80px",
          borderBottom: "24px solid #7a1f2b",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#7a1f2b",
          }}
        >
          Wijn · Eten · Slapen
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, lineHeight: 1 }}>
            Bacchi
          </div>
          <div style={{ fontSize: 48, marginTop: 24, color: "#6f655b" }}>
            Welke wijn, welk restaurant, welk hotel?
          </div>
        </div>
      </div>
    ),
    size
  );
}
