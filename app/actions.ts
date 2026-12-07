"use server"

import { headers } from "next/headers"

import { subscribeToWaitlist } from "@/lib/kit"

export type WaitlistState = {
  status: "idle" | "success" | "error"
  message: string
  email?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function joinWaitlist(
  _prevState: WaitlistState,
  formData: FormData
): Promise<WaitlistState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
      email,
    }
  }

  try {
    const referrer = (await headers()).get("referer") ?? undefined
    const result = await subscribeToWaitlist(email, referrer)

    switch (result.status) {
      case "subscribed":
        return {
          status: "success",
          message: "You're on the list! Check your inbox to confirm.",
        }
      case "already-subscribed":
        return {
          status: "success",
          message: "You're already on the waitlist. We'll be in touch.",
        }
      case "invalid-email":
        return {
          status: "error",
          message: "That email address doesn't look right.",
          email,
        }
      default:
        return {
          status: "error",
          message: "Something went wrong. Please try again in a moment.",
          email,
        }
    }
  } catch (error) {
    console.error("Waitlist signup failed:", error)
    return {
      status: "error",
      message: "Something went wrong. Please try again in a moment.",
      email,
    }
  }
}
