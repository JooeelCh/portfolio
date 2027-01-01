// zod/mini: este esquema viaja al navegador y así pesa bastante menos.
import * as z from "zod/mini";

export const CONTACT_REASONS = ["project", "job", "other"] as const;
export type ContactReason = (typeof CONTACT_REASONS)[number];

export const REASON_TAGS: Record<ContactReason, string> = {
  project: "Proyecto freelance",
  job: "Oportunidad laboral",
  other: "Otro",
};

export const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "nameMin"), z.maxLength(80, "nameMax")),
  email: z.pipe(
    z.string().check(z.trim()),
    z.email("emailInvalid").check(z.maxLength(254, "emailInvalid")),
  ),
  reason: z.enum(CONTACT_REASONS, { error: "reasonRequired" }),
  message: z.string().check(z.trim(), z.minLength(10, "messageMin"), z.maxLength(2000, "messageMax")),
  website: z.optional(z.string()),
});

export type ContactInput = z.infer<typeof contactSchema>;
