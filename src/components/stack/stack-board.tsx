"use client";

import { useState, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { containerVariants } from "@/content/motion";
import { stackCategories } from "@/content/stack";
import { LearningToggle } from "@/components/stack/learning-toggle";
import { StackCategoryCard } from "@/components/stack/stack-category-card";

export function StackBoard({ heading }: { heading: ReactNode }) {
  const t = useTranslations("Stack");
  const [showLearning, setShowLearning] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex items-center justify-between gap-4 sm:gap-6">
        {heading}
        <LearningToggle
          pressed={showLearning}
          onToggle={() => setShowLearning((prev) => !prev)}
          label={t("learning.label")}
          tooltip={showLearning ? t("learning.hide") : t("learning.show")}
        />
      </div>

      <motion.div
        data-motion-fallback
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12 grid items-stretch gap-6 xl:grid-cols-3"
      >
        {stackCategories.map((category) => (
          <StackCategoryCard
            key={category.id}
            category={category}
            showLearning={showLearning}
            title={t(`categories.${category.id}.title`)}
            subtitle={t(`categories.${category.id}.subtitle`)}
          />
        ))}
      </motion.div>
    </MotionConfig>
  );
}
