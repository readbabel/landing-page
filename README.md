# ReadBabel Landing

Landing page for ReadBabel: project intro plus an email waitlist backed by [Kit](https://kit.com).

- Next.js (App Router), TypeScript, Tailwind v4
- shadcn/ui with preset `b1FSjVzf6` (Base UI, Hugeicons)
- Waitlist: a Server Action calls the Kit v4 API, so the API key never reaches the browser

## Setup

```bash
cp .env.example .env.local   # fill in KIT_API_KEY
npm install
npm run dev
```

| Variable | Where to find it |
| --- | --- |
| `KIT_API_KEY` | Kit → Settings → Developer → API keys (v4) |
| `NEXT_PUBLIC_GITHUB_URL` | Optional. Shows a GitHub link in the header |

On submit the action upserts the subscriber (`POST /v4/subscribers`). New signups appear in Kit's
subscriber list; no confirmation email is sent.
