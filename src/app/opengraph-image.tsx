import { ImageResponse } from "next/og";

export const alt = "FONTORA — Your words. Your typography. Your style.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F9F7F3",
          color: "#161514",
          padding: "72px 84px",
          border: "1px solid #E5E0D8",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              border: "2px solid #CFC8BC",
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Georgia, serif",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            F
          </div>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 28,
              letterSpacing: "-0.02em",
              fontWeight: 500,
            }}
          >
            FONTORA
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "880px",
          }}
        >
          <span
            style={{
              fontSize: 20,
              color: "#9A3D22",
              fontFamily: "monospace",
            }}
          >
            Editorial Typography & Unicode Studio
          </span>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 72,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              fontWeight: 500,
            }}
          >
            Make every word feel different.
          </span>
          <span
            style={{
              fontSize: 26,
              color: "#4E4B46",
              lineHeight: 1.4,
            }}
          >
            Your words. Your typography. Your style.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E0D8",
            paddingTop: "24px",
            fontSize: 18,
            color: "#666159",
            fontFamily: "monospace",
          }}
        >
          <span>62 Unicode Styles · 35 Open-Source Fonts · 4 Utilities</span>
          <span>SIL OFL-1.1</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
