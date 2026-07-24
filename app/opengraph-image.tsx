import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Worth One Plan — Founding Access";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(60% 60% at 50% 30%, #1f1a12 0%, #141210 70%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c6a15b",
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          Founding Access · By Invitation
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 76,
            lineHeight: 1.05,
            color: "#ede7db",
            maxWidth: 900,
          }}
        >
          What if every client report took minutes instead of evenings?
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 26,
            color: "#a49b8c",
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          Worth One Plan · by Worth Advisors
        </div>
      </div>
    ),
    { ...size },
  );
}
