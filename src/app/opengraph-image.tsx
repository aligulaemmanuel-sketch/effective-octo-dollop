import { ImageResponse } from "next/og";

export const alt =
  "Emmanuel Asuva — software developer, AWS Cloud Practitioner and visual storyteller in Kenya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background:
          "linear-gradient(135deg, #07111f 0%, #102b3c 60%, #164b55 100%)",
        color: "#f4f8fa",
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", color: "#65dbea", fontSize: 24 }}>
        PORTFOLIO · KENYA
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 72, fontWeight: 700 }}>Emmanuel Asuva</div>
        <div style={{ color: "#c5d5dc", fontSize: 32 }}>
          Software Developer · AWS Cloud Practitioner
        </div>
      </div>
      <div style={{ display: "flex", color: "#d7ff64", fontSize: 24 }}>
        Web experiences · Cloud systems · Visual stories
      </div>
    </div>,
    size,
  );
}
