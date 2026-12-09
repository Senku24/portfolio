import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Nixon Paul, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public/portrait/portrait-px.png"), "base64");
const portraitSrc = `data:image/png;base64,${portrait}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F4F3EF", position: "relative", fontFamily: "sans-serif" }}>
        <img src={portraitSrc} width={560} height={560} alt="" style={{ position: "absolute", right: 10, top: 70, opacity: 0.5, imageRendering: "pixelated" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1, color: "#858479" }}>Interfaces, APIs, data, deploys.</div>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 78, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1, color: "#0E0E0D", marginTop: 6 }}>
            I build all of it
            <div style={{ width: 14, height: 14, marginLeft: 4, marginBottom: 12, borderRadius: 3, background: "#C8F03C", boxShadow: "inset 0 0 0 1.5px rgba(14,14,13,.18)" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 48, fontSize: 30, fontWeight: 600, color: "#2E2E2B" }}>
            <div style={{ width: 14, height: 14, borderRadius: 3, background: "#C8F03C" }} />
            Nixon Paul · Software Engineer
          </div>
        </div>
      </div>
    ),
    size,
  );
}
