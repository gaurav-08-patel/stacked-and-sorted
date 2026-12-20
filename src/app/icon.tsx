import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FAF6EF", color: "#1C1712", fontFamily: "Georgia, serif", fontSize: "34px", fontWeight: 700, borderRadius: "14px" }}>
        S<span style={{ color: "#C7501F" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
