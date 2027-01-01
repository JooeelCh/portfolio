import { useTranslations } from "next-intl";
import { AboutProfileCard } from "@/components/about/about-profile-card";
import { Reveal } from "@/components/layout/reveal";
import { SectionTitle } from "@/components/layout/section-title";

export function About() {
  const t = useTranslations("About");
  const paragraphs = [t("p1"), t("p2"), t("p3")];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex min-h-dvh flex-col justify-center px-6 pt-[clamp(6rem,14dvh,7rem)] pb-16 md:px-12"
    >
      <div className="section-container">
        <SectionTitle id="about-title" className="text-4xl leading-tight md:text-6xl">
          {t("title")}
        </SectionTitle>

        <div className="mt-10 grid gap-10 lg:mt-[clamp(2.5rem,6dvh,3.6rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,clamp(28rem,32vw,34rem))] lg:items-center lg:gap-16">
          <Reveal className="max-w-[90ch] space-y-6 text-base leading-relaxed md:text-lg lg:space-y-[clamp(1.5rem,3dvh,1.8rem)] lg:text-(length:--text-lead)">
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </Reveal>
          <Reveal>
            <AboutProfileCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
