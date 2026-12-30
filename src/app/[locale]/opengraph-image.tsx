import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { heroContent } from "@/content/hero";

export const alt = `Portfolio - ${heroContent.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          color: "#f4e7fd",
          backgroundColor: "#0b080d",
          backgroundImage: "linear-gradient(160deg, #0b080d 45%, #631e94)",
        }}
      >
        <div style={{ fontSize: 88 }}>{heroContent.name}</div>
        <div style={{ marginTop: 24, fontSize: 38, color: "#beb3c6" }}>{t("role")}</div>
      </div>
    ),
    size,
  );
}
