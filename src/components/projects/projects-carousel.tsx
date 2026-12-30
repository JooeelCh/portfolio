"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";

type Direction = 1 | -1;

const OFFSET = 24;
const SWIPE_THRESHOLD = 50;

const variants = {
  enter: (d: Direction) => ({ opacity: 0, x: d * OFFSET }),
  center: { opacity: 1, x: 0 },
  exit: (d: Direction) => ({ opacity: 0, x: d * -OFFSET }),
};

const arrowClass =
  "flex h-10 w-16 items-center justify-center rounded-full text-foreground " +
  "transition-opacity hover:opacity-70 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-30";

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const t = useTranslations("Projects");
  const [{ index, direction }, setState] = useState<{ index: number; direction: Direction }>({
    index: 0,
    direction: 1,
  });

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const total = projects.length;
  if (total === 0) return null;
  if (total === 1) return <ProjectCard project={projects[0]} />;

  const canPrev = index > 0;
  const canNext = index < total - 1;

  const go = (dir: Direction) =>
    setState((s) => {
      const next = s.index + dir;
      return next < 0 || next >= total ? s : { index: next, direction: dir };
    });

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" && canNext) {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" && canPrev) {
      e.preventDefault();
      go(-1);
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Solo gestos claramente horizontales: el vertical sigue siendo scroll.
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  };

  const project = projects[index];
  const position = t("position", { current: index + 1, total });

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t("title")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="flex flex-col gap-6 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={project.slug}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="group"
            aria-roledescription="slide"
            aria-label={position}
          >
            <ProjectCard project={project} />
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label={t("previous")}
            aria-disabled={!canPrev}
            onClick={() => go(-1)}
            className={arrowClass}
          >
            <ChevronLeft className="size-8" strokeWidth={1.25} aria-hidden />
          </button>
          <span aria-hidden className="font-mono text-sm tabular-nums text-foreground/70">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            aria-label={t("next")}
            aria-disabled={!canNext}
            onClick={() => go(1)}
            className={arrowClass}
          >
            <ChevronRight className="size-8" strokeWidth={1.25} aria-hidden />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {position}
        </p>
      </div>
    </MotionConfig>
  );
}
