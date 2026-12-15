import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.fullName} — Ingénieur Logiciel & Systèmes d'Information`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const PILLARS = [
  "Full-Stack & APIs",
  "NLP & Data",
  "Linux & Systems",
  "AWS Cloud",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(to right, rgba(161,161,170,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        {/* Top Row: Brand Monogram + Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                border: "2px solid #27272A",
                backgroundColor: "#18181B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                color: "#FAFAFA",
              }}
            >
              {profile.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#E4E4E7",
                }}
              >
                {profile.fullName}
              </span>
              <span style={{ fontSize: "15px", color: "#A1A1AA" }}>
                alias {profile.alias}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              border: "1px solid #27272A",
              backgroundColor: "rgba(24, 24, 27, 0.9)",
              fontSize: "16px",
              color: "#D4D4D8",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>Sénégal · UADB</span>
          </div>
        </div>

        {/* Center: Headline & Motto */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#FAFAFA",
            }}
          >
            Ingénieur Logiciel &amp; Systèmes d&apos;Information
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#34D399",
              letterSpacing: "0.02em",
            }}
          >
            {profile.motto.fr}
          </div>
        </div>

        {/* Bottom: Domain Pills + Email */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {PILLARS.map((pillar) => (
              <div
                key={pillar}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid #27272A",
                  backgroundColor: "#18181B",
                  fontSize: "16px",
                  color: "#E4E4E7",
                }}
              >
                {pillar}
              </div>
            ))}
          </div>

          <span style={{ fontSize: "16px", color: "#A1A1AA" }}>
            {profile.email}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
