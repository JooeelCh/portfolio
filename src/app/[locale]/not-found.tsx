import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <main id="main" tabIndex={-1} className="outline-none flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl md:text-6xl">{t("title")}</h1>
      <p>{t("description")}</p>
      <Link href="/" className="btn mt-4">
        {t("back")}
      </Link>
    </main>
  );
}
