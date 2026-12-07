import "server-only"

const KIT_API_URL = "https://api.kit.com/v4"

export type SubscribeResult =
  | { status: "subscribed" }
  | { status: "already-subscribed" }
  | { status: "invalid-email" }
  | { status: "error" }

type KitErrorBody = { errors?: string[] }

function getConfig() {
  const apiKey = process.env.KIT_API_KEY
  const formId = process.env.KIT_FORM_ID
  if (!apiKey || !formId) {
    throw new Error("KIT_API_KEY and KIT_FORM_ID must be set")
  }
  return { apiKey, formId }
}

async function kitPost(path: string, apiKey: string, body: unknown) {
  return fetch(`${KIT_API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Kit-Api-Key": apiKey,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  })
}

async function logKitError(step: string, response: Response) {
  const body = (await response.json().catch(() => ({}))) as KitErrorBody
  console.error(`Kit ${step} failed (${response.status}):`, body.errors)
}

/**
 * Adds an email to the Kit waitlist form.
 * Kit v4 needs the subscriber to exist before it can join a form,
 * so we upsert the subscriber first, then add them to the form.
 */
export async function subscribeToWaitlist(
  email: string,
  referrer?: string
): Promise<SubscribeResult> {
  const { apiKey, formId } = getConfig()

  const created = await kitPost("/subscribers", apiKey, {
    email_address: email,
  })
  if (created.status === 422) {
    return { status: "invalid-email" }
  }
  if (!created.ok) {
    await logKitError("create subscriber", created)
    return { status: "error" }
  }

  const added = await kitPost(
    `/forms/${encodeURIComponent(formId)}/subscribers`,
    apiKey,
    { email_address: email, referrer }
  )
  if (added.status === 201) {
    return { status: "subscribed" }
  }
  if (added.status === 200) {
    return { status: "already-subscribed" }
  }
  await logKitError("add subscriber to form", added)
  return { status: "error" }
}
