import { useTranslations } from "next-intl";

import { socialLinks } from "@/content/socials";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionTitle } from "../layout/section-title";
import { Reveal } from "@/components/layout/reveal";

export function Contact() {
  const t = useTranslations("Contact");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex min-h-dvh w-full flex-col px-6 pt-[clamp(6rem,14dvh,7rem)] pb-8 md:px-12"
    >
      <div className="section-container flex flex-1 flex-col">
        <SectionTitle id="contact-title" className="text-4xl sm:text-5xl lg:text-6xl">
          {t("title")}
        </SectionTitle>

        <div className="flex flex-1 items-center py-8">
          {/* En móvil las redes van después del formulario; en escritorio, bajo el texto. */}
          <div className="grid w-full gap-10 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-8">
            <Reveal className="flex flex-col gap-6">
              <h3 className="text-2xl uppercase sm:text-3xl lg:text-4xl">
                {t("heading")}
              </h3>
              <p className="max-w-prose font-heading text-sm leading-relaxed md:text-base lg:max-w-[44ch]">
                {t("intro")}
              </p>
            </Reveal>

            <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1" delay={0.1}>
              <ContactForm />
            </Reveal>

            <ul className="flex justify-center gap-4 lg:justify-start">
              {socialLinks.map(({ id, href, Icon, external }) => (
                <li key={id}>
                  <a
                    href={href}
                    aria-label={t(`socials.${id}`)}
                    title={t(`socials.${id}`)}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-foreground transition-[translate,background-color] hover:-translate-y-0.5 hover:bg-highlight/30 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40"
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}