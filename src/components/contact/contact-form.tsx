"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, CircleCheck, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useForm, type Control, type FieldError as RHFError } from "react-hook-form";
import { toast } from "sonner";
import { sendContactMessage, type ContactResult } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { heroContent } from "@/content/hero";
import { CONTACT_REASONS, contactSchema, type ContactInput, } from "@/lib/schemas/contact";
import { cn } from "@/lib/utils";

type ErrorCode = Exclude<ContactResult, { ok: true }>["code"] | "network";

const controlClass = cn(
  "h-11 rounded-md border border-foreground/50 bg-background/70 px-3 font-sans text-base shadow-none md:text-sm lg:h-[clamp(2.75rem,5dvh,3rem)] lg:text-(length:--text-note)",
  "dark:bg-background/70",
  "transition-colors hover:border-foreground/75",
  "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-accent/40",
  "aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-visible:border-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
);

const labelClass = "font-mono text-sm uppercase tracking-wider lg:text-[clamp(0.875rem,1.5dvh,0.9rem)]";

type TextFieldProps = {
  control: Control<ContactInput>;
  name: "name" | "email";
  label: string;
  type?: string;
  autoComplete?: string;
};

function TextField({ control, name, label, type = "text", autoComplete }: TextFieldProps) {
  const t = useTranslations("Contact");
  const id = `contact-${name}`;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id} className={labelClass}>
            {label}
          </FieldLabel>
          <Input
            {...field}
            id={id}
            type={type}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
            className={controlClass}
          />
          <FieldError
            errors={
              fieldState.error?.message
                ? [{ message: t(`errors.${fieldState.error.message}` as never) }]
                : undefined
            }
          />
        </Field>
      )}
    />
  );
}

export function ContactForm() {
  const t = useTranslations("Contact");
  const [sent, setSent] = useState(false);

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      reason: undefined,
      message: "",
      website: "",
    },
  });

  const { isSubmitting } = form.formState;

  const errorsFor = (error?: RHFError) =>
    error?.message
      ? [{ message: t(`errors.${error.message}` as never) }]
      : undefined;

  async function onSubmit(values: ContactInput) {
    let result: ContactResult;
    setSent(false);

    try {
      result = await sendContactMessage(values);
    } catch {
      toastError("network");
      return;
    }

    if (result.ok) {
      toast.success(t("toast.success.title"), {
        description: t("toast.success.description"),
      });
      form.reset();
      setSent(true);
      return;
    }

    toastError(result.code);
  }

  function toastError(code: ErrorCode) {
    toast.error(t(`toast.error.${code}.title`), {
      description: t(`toast.error.${code}.description`, {
        email: heroContent.social.email,
      }),
    });
  }

  return (
    // Al escribir otro mensaje se retira la confirmación anterior.
    <form onSubmit={form.handleSubmit(onSubmit)} onChange={() => setSent(false)} noValidate>
      <fieldset
        disabled={isSubmitting}
        className="relative grid min-w-0 gap-x-6 gap-y-[clamp(1rem,2.6dvh,1.5rem)] sm:grid-cols-2"
      >
        <TextField
          control={form.control}
          name="name"
          label={t("form.name")}
          autoComplete="name"
        />
        <TextField
          control={form.control}
          name="email"
          label={t("form.email")}
          type="email"
          autoComplete="email"
        />

        <Controller
          name="reason"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
              <FieldLabel htmlFor="contact-reason" className={labelClass}>
                {t("form.reason")}
              </FieldLabel>
              <div className="relative">
                <select
                  {...field}
                  value={field.value ?? ""}
                  id="contact-reason"
                  aria-invalid={fieldState.invalid}
                  className={cn(
                    controlClass,
                    "w-full appearance-none pr-10 outline-none [&>option]:bg-popover [&>option]:text-popover-foreground",
                  )}
                >
                  <option value="" disabled>
                    {t("form.reasonPlaceholder")}
                  </option>
                  {CONTACT_REASONS.map((reason) => (
                    <option key={reason} value={reason}>
                      {t(`reasons.${reason}`)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-foreground/60"
                />
              </div>
              <FieldError errors={errorsFor(fieldState.error)} />
            </Field>
          )}
        />

        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
              <FieldLabel htmlFor="contact-message" className={labelClass}>
                {t("form.message")}
              </FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                aria-invalid={fieldState.invalid}
                className={cn(
                  controlClass,
                  "h-auto min-h-[clamp(7rem,20dvh,12.5rem)] max-h-64 overflow-y-auto py-3 lg:h-auto lg:min-h-[clamp(7rem,calc(36dvh_-_8rem),13.6rem)] lg:max-h-96",
                )}
              />
              <FieldError errors={errorsFor(fieldState.error)} />
            </Field>
          )}
        />

        <div aria-hidden inert className="sr-only">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...form.register("website")}
          />
        </div>

        <div className="flex sm:col-span-2 sm:justify-end">
          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-11 w-full btn-primary rounded-full px-6 font-heading text-xs uppercase tracking-wider transition-shadow disabled:opacity-70 sm:h-10 sm:w-auto lg:h-[clamp(2.5rem,4.8dvh,2.88rem)] lg:px-[clamp(1.5rem,3dvh,1.8rem)] lg:text-[clamp(0.75rem,1.4dvh,0.84rem)]"
          >
            {isSubmitting ? t("form.submitting") : t("form.submit")}
            {isSubmitting ? <Spinner /> : <Send aria-hidden />}
          </Button>
        </div>
        <div role="status" className="sm:col-span-2">
          {sent && (
            <p className="flex items-start gap-3 rounded-md border border-status-available/50 p-4 text-sm">
              <CircleCheck aria-hidden className="size-5 shrink-0 text-status-available" />
              <span className="font-text">
                <strong className="block">{t("toast.success.title")}</strong>
                {t("toast.success.description")}
              </span>
            </p>
          )}
        </div>
      </fieldset>
    </form>
  );
}