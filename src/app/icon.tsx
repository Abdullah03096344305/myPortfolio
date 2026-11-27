import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MonogramIcon } from "@/components/layout/Monogram";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const bold = await readFile(join(process.cwd(), "src/assets/fonts/SpaceGrotesk-700.woff"));
  return new ImageResponse(<MonogramIcon size={32} radius={8} />, {
    ...size,
    fonts: [{ name: "Space Grotesk", data: bold, weight: 700, style: "normal" }],
  });
}
