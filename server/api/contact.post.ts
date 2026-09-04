import { readBody, createError } from 'h3'
import { contactSchema } from '~~/shared/contact-schema'

/**
 * Proxies the contact form to the self-hosted mail API so no credential for it
 * ever reaches the browser.
 */
export default defineEventHandler(async event => {
  const body = await readBody(event)
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    // Field-level errors so a non-browser client gets the same detail the form
    // shows, rather than a bare "missing fields".
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid contact submission',
      data: { errors: parsed.error.flatten().fieldErrors },
    })
  }

  try {
    await $fetch('https://email.spencerfrost.ca/api/portfolio/contact', {
      method: 'POST',
      body: parsed.data,
    })
  } catch (error) {
    // The upstream response can carry the sender's address and internal detail,
    // so it's logged rather than returned.
    console.error('Contact proxy send failed:', error)
    throw createError({
      statusCode: 502,
      statusMessage: 'Mail service unavailable',
    })
  }

  return { success: true }
})
