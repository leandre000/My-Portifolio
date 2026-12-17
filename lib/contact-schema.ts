import { z } from "zod"

import { contactSubjects, type ContactSubject } from "@/lib/contact-fields"

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Enter a valid email.").max(254, "Enter a valid email."),
  subject: z.string().refine(
    (value): value is ContactSubject =>
      (contactSubjects as readonly string[]).includes(value),
    "Choose a subject.",
  ),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
  website: z.string().max(200).optional(),
  project: z.string().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  referee: z.string().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
})

export type ContactPayload = z.infer<typeof contactSchema>
