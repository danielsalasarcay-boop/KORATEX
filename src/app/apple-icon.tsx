import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", borderRadius: 38, position: "relative" }}>
      <div style={{ width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "#ef3e2d", color: "white", fontFamily: "Arial", fontWeight: 900, fontStyle: "italic", fontSize: 90 }}>K</div>
      <div style={{ position: "absolute", right: 32, top: 30, width: 28, height: 28, borderRadius: 20, background: "#1e6b3a", border: "5px solid #1e1e1e" }} />
    </div>,
    size,
  );
}
