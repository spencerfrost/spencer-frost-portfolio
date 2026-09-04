import { z } from 'zod'

/**
 * One definition for both ends of the contact form. The client wraps this with
 * `toTypedSchema()` for vee-validate; `server/api/contact.post.ts` runs the same
 * object over the request body. Before this existed the server only checked that
 * the three fields were truthy, so the rules below were decoration that anyone
 * could POST straight past.
 */
export const MESSAGE_MAX_LENGTH = 500

export const contactSchema = z.object({
  name: z
    .string({ required_error: 'Name is required.' })
    .min(2, { message: 'Name must be at least 2 characters long.' }),
  email: z
    .string({ required_error: 'Email is required.' })
    .email({ message: 'Invalid email address.' }),
  message: z
    .string({ required_error: 'Message is required.' })
    .min(10, { message: 'Message must be at least 10 characters long.' })
    .max(MESSAGE_MAX_LENGTH, {
      message: `Message must not exceed ${MESSAGE_MAX_LENGTH} characters.`,
    }),
})

export type ContactPayload = z.infer<typeof contactSchema>
