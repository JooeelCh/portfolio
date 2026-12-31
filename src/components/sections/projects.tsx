import { getLocale, getTranslations } from "next-intl/server";
import { getProjects } from "@/content/projects";
import { Reveal } from "@/components/layout/reveal";
import { SectionTitle } from "@/components/layout/section-title";
import { ProjectsCarousel } from "@/components/projects/projects-carousel";

export async function Projects() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("Projects")]);
  const projects = getProjects(locale);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="flex min-h-dvh w-full flex-col px-6 pb-16 pt-[clamp(6rem,14dvh,7rem)] md:px-12"
    >
      <div className="section-container flex flex-1 flex-col gap-8">  
        <SectionTitle id="projects-title" className="text-4xl md:text-6xl">
          {t("title")}
        </SectionTitle>
        <Reveal>
          <ProjectsCarousel projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
