import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mahbub Alam. Systems built to be depended on.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "src/assets/mahbub-og.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#bbbcc0",
          color: "#14161a",
          overflow: "hidden",
        }}
      >
        <img
          src={src}
          width={630}
          height={630}
          alt=""
          style={{ position: "absolute", right: -20, bottom: 0 }}
        />
        <div
          style={{
            position: "absolute",
            right: -20,
            bottom: 0,
            width: 630,
            height: 630,
            background: "linear-gradient(to right, #bbbcc0 0%, rgba(187,188,192,0.5) 18%, rgba(187,188,192,0) 45%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -20,
            top: 0,
            width: 630,
            height: 140,
            background: "linear-gradient(to bottom, #bbbcc0 0%, rgba(187,188,192,0) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
            width: 650,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 700 }}>Mahbub Alam</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 0.98, letterSpacing: -2 }}>
              Systems built to be depended on.
            </div>
            <div style={{ fontSize: 27, marginTop: 28 }}>Engineer, founder, AI researcher</div>
          </div>
          <div style={{ fontSize: 22 }}>iammahbubalam.me</div>
        </div>
      </div>
    ),
    size,
  );
}
