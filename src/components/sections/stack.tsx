import { useTranslations } from "next-intl";
import { SectionTitle } from "@/components/layout/section-title";
import { StackBoard } from "@/components/stack/stack-board";

export function Stack() {
  const t = useTranslations("Stack");

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="flex min-h-dvh flex-col justify-center px-6 pt-[clamp(6rem,14dvh,7rem)] pb-24 sm:pb-28 md:px-12 lg:pb-16"
    >
      <div className="section-container">
        <StackBoard
          heading={
            <SectionTitle
              id="stack-title"
              className="min-w-0 text-balance text-3xl leading-tight sm:text-5xl lg:text-6xl"
            >
              {t("title")}
            </SectionTitle>
          }
        />
      </div>
    </section>
  );
}
