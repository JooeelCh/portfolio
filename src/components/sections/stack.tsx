import { useTranslations } from "next-intl";
import { StackBoard } from "@/components/stack/stack-board";

export function Stack() {
  const t = useTranslations("Stack");

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="glow-bottom scroll-mt-24 px-6 py-24 sm:py-28 md:px-12"
    >
      <div className="section-container">
        <StackBoard
          heading={
            <h2
              id="stack-title"
              className="min-w-0 text-balance text-3xl leading-tight sm:text-5xl lg:text-6xl"
            >
              {t("title")}
            </h2>
          }
        />
      </div>
    </section>
  );
}
