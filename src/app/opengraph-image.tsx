import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const alt = site.seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/fonts");

// Glows drawn as SVG radial gradients (satori's CSS radial-gradient clips to a hard edge).
const glowSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<radialGradient id="v" cx="1040" cy="60" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7C5CFF" stop-opacity="0.55"/><stop offset="1" stop-color="#7C5CFF" stop-opacity="0"/></radialGradient>
<radialGradient id="c" cx="80" cy="640" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#22D3EE" stop-opacity="0.35"/><stop offset="1" stop-color="#22D3EE" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="url(#v)"/><rect width="1200" height="630" fill="url(#c)"/>
</svg>`;
const glowSrc = `data:image/svg+xml;base64,${Buffer.from(glowSvg).toString("base64")}`;

export default async function OpengraphImage() {
  const [bold, medium] = await Promise.all([
    readFile(join(fontDir, "SpaceGrotesk-700.woff")),
    readFile(join(fontDir, "SpaceGrotesk-500.woff")),
  ]);
  const host = new URL(profile.siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#07070B",
          position: "relative",
        }}
      >
        <img src={glowSrc} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            {site.monogram}
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, color: "#9A9AB0" }}>{profile.fullName}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 196, fontWeight: 700, lineHeight: 0.95, letterSpacing: -8, color: "#EDEDF2" }}>{profile.name}</div>
          <div
            style={{
              marginTop: 24,
              fontSize: 40,
              fontWeight: 500,
              backgroundImage: "linear-gradient(90deg, #7C5CFF 0%, #22D3EE 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {site.seo.ogStrap}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: "#9A9AB0" }}>
          <div>{host}</div>
          <div>{profile.location}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
