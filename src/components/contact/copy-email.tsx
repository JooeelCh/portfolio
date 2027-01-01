"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";

export function CopyEmail({ email }: { email: string }) {
  const t = useTranslations("Contact.copy");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Sin permiso de portapapeles: el correo sigue visible para copiarlo a mano.
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
      <span className="text-sm break-all select-all md:text-base">{email}</span>
      <button
        type="button"
        onClick={copy}
        aria-label={t("label")}
        title={t("label")}
        className="grid size-11 place-items-center rounded-lg text-foreground/75 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {copied ? <Check aria-hidden className="size-5 text-highlight" /> : <Copy aria-hidden className="size-5" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? t("done") : ""}
      </span>
    </div>
  );
}
