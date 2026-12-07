import "server-only"

const KIT_API_URL = "https://api.kit.com/v4"

export type SubscribeResult =
  | { status: "subscribed" }
  | { status: "already-subscribed" }
  | { status: "invalid-email" }
  | { status: "error" }

type KitErrorBody = { errors?: string[] }

/**
 * Adds an email to the Kit subscriber list.
 * Kit upserts: 201 means a new subscriber, 200 means they already existed.
 */
export async function subscribeToWaitlist(
  email: string
): Promise<SubscribeResult> {
  const apiKey = process.env.KIT_API_KEY
  if (!apiKey) {
    throw new Error("KIT_API_KEY must be set")
  }

  const response = await fetch(`${KIT_API_URL}/subscribers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Kit-Api-Key": apiKey,
    },
    body: JSON.stringify({ email_address: email }),
    cache: "no-store",
  })

  if (response.status === 201) {
    return { status: "subscribed" }
  }
  if (response.status === 200) {
    return { status: "already-subscribed" }
  }
  if (response.status === 422) {
    return { status: "invalid-email" }
  }

  const body = (await response.json().catch(() => ({}))) as KitErrorBody
  console.error(`Kit create subscriber failed (${response.status}):`, body.errors)
  return { status: "error" }
}
