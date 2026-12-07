"use client"

import { useActionState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  Loading03Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons"

import { joinWaitlist, type WaitlistState } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const initialState: WaitlistState = { status: "idle", message: "" }

export function WaitlistForm({
  id,
  className,
}: {
  id: string
  className?: string
}) {
  const [state, formAction, pending] = useActionState(
    joinWaitlist,
    initialState
  )
  const messageId = `${id}-message`

  if (state.status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "flex items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm",
          className
        )}
      >
        <HugeiconsIcon
          icon={CheckmarkCircle02Icon}
          className="size-5 shrink-0 text-primary"
        />
        <span>{state.message}</span>
      </div>
    )
  }

  return (
    <form action={formAction} className={cn("w-full", className)} noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Label htmlFor={id} className="sr-only">
          Email address
        </Label>
        <div className="relative flex-1">
          <HugeiconsIcon
            icon={Mail01Icon}
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={id}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            defaultValue={state.email}
            aria-invalid={state.status === "error" || undefined}
            aria-describedby={messageId}
            className="h-10 pl-9"
          />
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="h-10 px-4"
        >
          {pending && (
            <HugeiconsIcon icon={Loading03Icon} className="animate-spin" />
          )}
          {pending ? "Joining…" : "Join the waitlist"}
        </Button>
      </div>
      <p
        id={messageId}
        aria-live="polite"
        className={cn(
          "mt-2 min-h-5 text-xs",
          state.status === "error"
            ? "text-destructive"
            : "text-muted-foreground"
        )}
      >
        {state.status === "error"
          ? state.message
          : "No spam. Only launch news and calls for contributors."}
      </p>
    </form>
  )
}
