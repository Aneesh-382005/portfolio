import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0a0f0d",
          backgroundImage:
            "radial-gradient(circle at 25% 15%, rgba(74,222,128,0.14), transparent 45%)",
          padding: "80px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", color: "#4ade80", fontSize: 24, opacity: 0.7 }}>
          aneeshgrover.me
        </div>
        <div
          style={{
            display: "flex",
            color: "#f5f1e6",
            fontSize: 76,
            fontWeight: 700,
            marginTop: 24,
          }}
        >
          Aneesh Grover
        </div>
        <div
          style={{
            display: "flex",
            color: "#4ade80",
            fontSize: 34,
            marginTop: 20,
          }}
        >
          {"> building infra, agents, and dev tooling"}
        </div>
        <div
          style={{
            display: "flex",
            color: "#f5f1e6",
            opacity: 0.4,
            fontSize: 24,
            marginTop: 56,
          }}
        >
          Next.js · TypeScript · Tailwind
        </div>
      </div>
    ),
    { ...size }
  );
}
