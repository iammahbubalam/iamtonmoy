import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mahbub Alam: founder, engineer and researcher.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "src/assets/mahbub-og.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const sq = (fill: string) => ({ width: 22, height: 22, borderRadius: 4, background: fill });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4f5f2", color: "#101412", padding: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", width: 50, gap: 6 }}>
              <div style={sq("#101412")} />
              <div style={sq("#101412")} />
              <div style={sq("#101412")} />
              <div style={sq("#006a4e")} />
            </div>
            <div style={{ fontSize: 30, fontWeight: 600 }}>Mahbub Alam</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.5 }}>
              Founder, engineer and researcher.
            </div>
            <div style={{ fontSize: 28, marginTop: 24, color: "#424945" }}>
              Agnos Limited. ZenDevz. Goowali. ACL 2026.
            </div>
          </div>
          <div style={{ fontSize: 22, color: "#006a4e" }}>iammahbubalam.me</div>
        </div>
        <div style={{ display: "flex", width: 430, height: 518, borderRadius: 24, overflow: "hidden", background: "#bbbcc0" }}>
          <img src={src} width={518} height={518} alt="" style={{ marginLeft: -44 }} />
        </div>
      </div>
    ),
    size,
  );
}
