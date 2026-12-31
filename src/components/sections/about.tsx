import { useTranslations } from "next-intl";
import { AboutProfileCard } from "@/components/about/about-profile-card";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { SectionTitle } from "@/components/layout/section-title";

export function About() {
  const t = useTranslations("About");
  const paragraphs = [t("p1"), t("p2"), t("p3")];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="min-h-dvh px-6 pt-[clamp(6rem,14dvh,7rem)] pb-20 md:px-12"
    >
      <div className="section-container flex flex-col gap-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-16">
          <div>
            <SectionTitle id="about-title" className="text-4xl leading-tight md:text-6xl">
              {t("title")}
            </SectionTitle>

            <Reveal className="mt-10 max-w-[90ch] space-y-6 text-base leading-relaxed md:text-lg">
              {paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </Reveal>
          </div>
          <Reveal className="self-end" delay={0.15}>
            <AboutProfileCard />
          </Reveal>
        </div>

        <Reveal className="rounded-3xl bg-linear-to-b from-secondary/20 to-transparent px-6 py-10 text-center md:px-12">
          <p className="mx-auto max-w-[120ch] font-heading text-sm leading-relaxed md:text-base">
            {t("cta.text")}
          </p>
          <a href="#contact" className="btn btn-primary mt-5 gap-1.5">
            {t("cta.button")}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
