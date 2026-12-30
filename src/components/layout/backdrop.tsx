"use client";

import { useEffect, useRef } from "react";
import { setGlow } from "@/lib/pointer-glow";

export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // En táctil el brillo se mueve solo, por CSS.
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setGlow(el, e.clientX, e.clientY));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="backdrop">
      <div className="backdrop-aurora" />
      <div className="backdrop-dots" />
      <div className="backdrop-lit" />
    </div>
  );
}
