import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MailCraft — Open source email template builder";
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
          backgroundColor: "#FAFAF8",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: "#E85D3A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 32,
            }}
          >
            M
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, color: "#1A1A1A" }}>
            MailCraft
            <span style={{ color: "#E85D3A" }}>.love</span>
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "#4B4B4B",
            textAlign: "center",
            maxWidth: 700,
            lineHeight: 1.4,
          }}
        >
          Build beautiful email templates, visually.
        </div>

        {/* Features */}
        <div
          style={{
            display: "flex",
            gap: 32,
            marginTop: 40,
            fontSize: 18,
            color: "#6B7280",
          }}
        >
          <span>30 Block Types</span>
          <span style={{ color: "#E5E5E3" }}>|</span>
          <span>Drag & Drop</span>
          <span style={{ color: "#E5E5E3" }}>|</span>
          <span>Brand Kit</span>
          <span style={{ color: "#E5E5E3" }}>|</span>
          <span>Free Forever</span>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            fontSize: 14,
            color: "#9CA3AF",
          }}
        >
          Open source on GitHub — by Color Vivo Internet, SL
        </div>
      </div>
    ),
    { ...size }
  );
}
