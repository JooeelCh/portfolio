"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const t = useTranslations("Error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" tabIndex={-1} className="outline-none flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl md:text-6xl">{t("title")}</h1>
      <p>{t("description")}</p>
      <button type="button" onClick={() => retry()} className="btn mt-4">
        {t("retry")}
      </button>
    </main>
  );
}
