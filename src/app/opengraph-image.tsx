import { ImageResponse } from "next/og";

export const alt = "Avanço AI — Sua empresa atendendo e vendendo 24 horas.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 76,
        background: "#092b22",
        color: "#f8f9f2",
        fontWeight: 700,
        letterSpacing: -4,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 56 }}>
        <svg
          width="64"
          height="56"
          viewBox="0 0 44 38"
          style={{ marginRight: 18 }}
        >
          <path
            fill="#b4fa52"
            d="M0 36 19 2h11L11 36H0Zm17 0L32 9l12 27H33l-2.6-7.1H21L17 36Z"
          />
        </svg>
        Avanço AI
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 94,
          lineHeight: 1.1,
        }}
      >
        <span>Sua empresa</span>
        <span>atendendo e vendendo</span>
        <span style={{ color: "#b4fa52" }}>24 horas.</span>
      </div>
    </div>,
    size,
  );
}
