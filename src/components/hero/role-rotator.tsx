"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STEP_MS = 1500;

type Props = {
  phrases: string[];
  role: string;
  className?: string;
};

// Recorre las frases una sola vez y termina en el rol completo.
export function RoleRotator({ phrases, role, className }: Props) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const finished = step >= phrases.length;

  useEffect(() => {
    if (finished) return;
    // Con movimiento reducido salta directo al rol completo. Se hace después
    // de montar para que el primer render coincida con el del servidor.
    const timer = setTimeout(
      () => setStep((s) => (reduceMotion ? phrases.length : s + 1)),
      reduceMotion ? 0 : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [step, finished, reduceMotion, phrases.length]);

  const text = finished ? role : phrases[step];

  return (
    <p className={className}>
      <span className="sr-only">{role}</span>
      <span aria-hidden="true" className="grid">
        {/* Reserva el alto del texto más largo para que nada salte */}
        <span className="invisible font-text [grid-area:1/1]">{role}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={text}
            className="font-text [grid-area:1/1]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
