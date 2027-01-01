"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function SectionTitle({ id, children, className }: Props) {
  return (
    <h2 id={id} className={cn("w-fit", className)}>
      {children}
      <motion.span
        aria-hidden="true"
        data-motion-fallback
        className="mt-3 block h-1 w-24 origin-left rounded-full motion-reduce:transform-none! bg-linear-to-r from-(--cta-from) to-highlight"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </h2>
  );
}
