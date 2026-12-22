import { ImageResponse } from "next/og"

export const alt = "DevLogs. Build. Ship. Repeat."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#e5e5e5",
          color: "#111",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -2 }}>DevLogs</div>
        <div style={{ fontSize: 48, marginTop: 16 }}>Indie Android studio. Build. Ship. Repeat.</div>
      </div>
    ),
    size,
  )
}
