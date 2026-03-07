import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default function Icon() {
  const font = readFileSync(
    join(process.cwd(), "public/fonts/ClashDisplay-Bold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: 32,
          height: 32,
          background: "#050507",
          borderRadius: 6,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            color: "#EDEDED",
            fontSize: 15,
            fontWeight: 700,
            fontFamily: "ClashDisplay",
            letterSpacing: "-0.5px",
            lineHeight: 1,
          }}
        >
          VS
        </span>
        <span
          style={{
            color: "#7C3AED",
            fontSize: 15,
            fontWeight: 700,
            fontFamily: "ClashDisplay",
            lineHeight: 1,
          }}
        >
          .
        </span>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "ClashDisplay",
          data: font,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
