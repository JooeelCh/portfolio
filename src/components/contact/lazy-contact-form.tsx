"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";

// Reserva el alto aproximado del formulario para que nada salte al cargarlo.
const placeholder = <div aria-hidden="true" className="min-h-[34rem] sm:min-h-[27rem]" />;

// El formulario (react-hook-form, zod) se descarga recién al acercarse a la sección.
const ContactForm = dynamic(() => import("./contact-form").then((m) => m.ContactForm), {
  ssr: false,
  loading: () => placeholder,
});

export function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "800px 0px" });

  return <div ref={ref}>{near ? <ContactForm /> : placeholder}</div>;
}
