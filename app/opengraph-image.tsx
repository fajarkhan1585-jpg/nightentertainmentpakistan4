import { ImageResponse } from "next/og";
import { PRIMARY_KEYWORD, SITE_NAME } from "@/lib/constants";

export const alt = `${PRIMARY_KEYWORD} — Complete nightlife guide`;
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
          background: "linear-gradient(135deg, #0a0a12 0%, #1a1a2e 50%, #252542 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 30% 20%, rgba(233,69,96,0.3) 0%, transparent 50%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 70% 80%, rgba(123,44,191,0.25) 0%, transparent 50%)",
          }}
        />
        <p
          style={{
            fontSize: 28,
            color: "#e94560",
            margin: 0,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {SITE_NAME}
        </p>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.15,
            margin: "24px 0 0",
          }}
        >
          {PRIMARY_KEYWORD}
        </h1>
        <p
          style={{
            fontSize: 26,
            color: "#9ca3af",
            marginTop: 24,
            textAlign: "center",
          }}
        >
          Clubs · Concerts · Rooftop Lounges · Live Events
        </p>
      </div>
    ),
    { ...size }
  );
}
