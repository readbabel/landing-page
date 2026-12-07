# ReadBabel Landing

Landing page for ReadBabel: project intro plus an email waitlist backed by [Kit](https://kit.com).

- Next.js (App Router), TypeScript, Tailwind v4
- shadcn/ui with preset `b1FSjVzf6` (Base UI, Hugeicons)
- Waitlist: a Server Action calls the Kit v4 API, so the API key never reaches the browser

## Setup

```bash
cp .env.example .env.local   # fill in KIT_API_KEY and KIT_FORM_ID
npm install
npm run dev
```

| Variable | Where to find it |
| --- | --- |
| `KIT_API_KEY` | Kit → Settings → Developer → API keys (v4) |
| `KIT_FORM_ID` | Numeric id in the URL of the Kit form that holds the waitlist |
| `NEXT_PUBLIC_GITHUB_URL` | Optional. Shows a GitHub link in the header |

On submit the action upserts the subscriber (`POST /v4/subscribers`) and then adds them to the form
(`POST /v4/forms/{id}/subscribers`). Whether Kit sends a confirmation email depends on the form's
double opt-in setting in Kit.
