import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { heroContent } from "@/content/hero";
import { techById, type TechId } from "@/content/stack";

export const alt = `Portfolio - ${heroContent.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK: TechId[] = ["react", "nextjs", "typescript", "nodejs", "python", "postgresql"];

// Matriz de puntos del fondo, como SVG porque el generador no repite degradados.
const dots = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"><defs><pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="1.6" fill="#f4e7fd" fill-opacity="0.14"/></pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`;

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });
  // Copia en JPG de la foto del hero: el generador no lee WebP.
  const photo = await readFile(join(process.cwd(), "public/images/hero-avatar-og.jpg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          color: "#f4e7fd",
          backgroundColor: "#0b080d",
          backgroundImage: "linear-gradient(160deg, #0b080d 45%, #631e94)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={`data:image/svg+xml;base64,${Buffer.from(dots).toString("base64")}`}
          width={size.width}
          height={size.height}
          style={{ position: "absolute", top: 0, left: 0 }}
        />

        <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
          <div style={{ fontSize: 76 }}>{heroContent.name}</div>
          <div style={{ marginTop: 24, fontSize: 34, color: "#beb3c6" }}>{t("role")}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
            {STACK.map((id) => (
              <div
                key={id}
                style={{
                  display: "flex",
                  padding: "8px 20px",
                  borderRadius: 999,
                  border: "1px solid #22d3ee",
                  fontSize: 24,
                }}
              >
                {techById[id].name}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: 6,
            borderRadius: 999,
            backgroundImage: "linear-gradient(160deg, #c084fc, #22d3ee)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={`data:image/jpeg;base64,${photo}`}
            width={360}
            height={360}
            style={{ borderRadius: 999, objectFit: "cover", objectPosition: "50% 25%" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
