import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F9F7F3",
          border: "6px solid #CFC8BC",
          borderRadius: "36px",
          fontFamily: "Georgia, serif",
          color: "#161514",
          fontSize: 112,
          fontWeight: 600,
          position: "relative",
        }}
      >
        <span>F</span>
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: 36,
            width: 18,
            height: 18,
            borderRadius: 9999,
            backgroundColor: "#9A3D22",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
