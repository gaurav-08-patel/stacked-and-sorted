import { ImageResponse } from "next/og";
export const alt = "Stacked & Sorted — The internet, stacked and sorted for you.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#FAF6EF", color: "#1C1712", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", marginTop: "0px", fontSize: "96px", lineHeight: 1.05, fontWeight: 600 }}>
          Stacked &amp; Sorted<span style={{ color: "#C7501F" }}>.</span>
        </div>
        <div style={{ width: "96px", height: "8px", borderRadius: "999px", background: "#C7501F", marginTop: "24px" }} />
        <div style={{ display: "flex", marginTop: "28px", fontSize: "36px", fontStyle: "italic", color: "#3d362d" }}>
          The internet, stacked and sorted for you.
        </div>
        <div style={{ marginTop: "48px", display: "flex", gap: "48px", fontSize: "22px", letterSpacing: "4px", color: "#1C1712" }}>
          <div style={{ display: "flex", gap: "10px" }}><span>AI TOOLS</span></div>
          <div style={{ display: "flex", gap: "10px" }}><span>TECH EXPLAINED</span></div>
          <div style={{ display: "flex", gap: "10px" }}><span>TRENDING</span></div>
          <div style={{ display: "flex", gap: "10px" }}><span>HOW-TO GUIDES</span></div>
        </div>
      </div>
    ),
    { ...size }
  );
}
