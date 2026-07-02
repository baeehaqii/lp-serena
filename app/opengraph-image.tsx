import { ImageResponse } from "next/og";

export const alt =
  "Sapphire Serenity Adiwerna – Perumahan Modern di Adiwerna, Tegal";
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
          background: "linear-gradient(135deg, #7F1616 0%, #B91C1C 100%)",
          color: "white",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.9, letterSpacing: 2 }}>
          SAPPHIRE SERENITY ADIWERNA
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
            Selaras. Seimbang. Serenity.
          </div>
          <div style={{ fontSize: 34, opacity: 0.85 }}>
            Jl. Raya Singkil Kaliwadas, Adiwerna · Keamanan 24/7
          </div>
        </div>
        <div style={{ fontSize: 30, opacity: 0.75 }}>
          sapphireserenityadiwerna.com
        </div>
      </div>
    ),
    size,
  );
}
