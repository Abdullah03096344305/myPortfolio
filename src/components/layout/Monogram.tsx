import { site } from "@/data/site";

/** "AA" monogram on the signature gradient — rendered by `ImageResponse` for favicons. */
export function MonogramIcon({ size, radius }: { size: number; radius: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius,
        background: "linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)",
        color: "#fff",
        fontFamily: "Space Grotesk",
        fontWeight: 700,
        fontSize: Math.round(size * 0.44),
        letterSpacing: -size * 0.02,
      }}
    >
      {site.monogram}
    </div>
  );
}
