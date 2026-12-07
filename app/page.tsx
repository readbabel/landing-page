import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  AiMagicIcon,
  BookOpen01Icon,
  CopyrightIcon,
  FavouriteIcon,
  GithubIcon,
  PencilEdit02Icon,
  SourceCodeIcon,
  ThumbsUpIcon,
  TranslateIcon,
} from "@hugeicons/core-free-icons"

import { WaitlistForm } from "@/components/waitlist-form"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB_URL

const steps: { icon: IconSvgElement; title: string; text: string }[] = [
  {
    icon: AiMagicIcon,
    title: "AI drafts",
    text: "Open models produce a readable first translation of the whole book in minutes.",
  },
  {
    icon: PencilEdit02Icon,
    title: "People refine",
    text: "Readers who know both languages fix it, paragraph by paragraph.",
  },
  {
    icon: ThumbsUpIcon,
    title: "Readers vote",
    text: "The community picks the best version of every passage. Every sentence keeps its history.",
  },
]

const phases = [
  {
    phase: "Phase 1",
    title: "Library & AI translation",
    items: [
      "Upload public-domain and openly licensed ebooks",
      "Full-book AI translation",
      "Web reader and EPUB export",
    ],
  },
  {
    phase: "Phase 2",
    title: "Community proofreading",
    items: [
      "Paragraph-level editing",
      "Voting on translations",
      "Bilingual side-by-side reading",
    ],
  },
  {
    phase: "Phase 3",
    title: "Learn through books",
    items: ["Tap-to-translate", "Personal vocabulary", "Spaced repetition"],
  },
]

const principles: { icon: IconSvgElement; title: string; text: string }[] = [
  {
    icon: SourceCodeIcon,
    title: "100% open source",
    text: "Code under AGPL-3.0, community translations under CC BY-SA 4.0.",
  },
  {
    icon: FavouriteIcon,
    title: "Non-profit",
    text: "No ads, no paid tiers, no selling your data. Ever.",
  },
  {
    icon: CopyrightIcon,
    title: "Respects copyright",
    text: "Only public-domain works, open licenses that allow derivatives, or books shared by their own author.",
  },
]

const languages = ["Tiếng Việt", "English", "Français", "中文"]

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <HugeiconsIcon
              icon={BookOpen01Icon}
              className="size-5 text-primary"
            />
            ReadBabel
          </a>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#how" className="hidden hover:text-foreground sm:inline">
              How it works
            </a>
            <a
              href="#roadmap"
              className="hidden hover:text-foreground sm:inline"
            >
              Roadmap
            </a>
            {GITHUB_URL && (
              <a
                href={GITHUB_URL}
                className="flex items-center gap-1.5 hover:text-foreground"
              >
                <HugeiconsIcon icon={GithubIcon} className="size-4" />
                GitHub
              </a>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto flex max-w-3xl flex-col items-center px-6 pt-20 pb-16 text-center sm:pt-28">
          <Badge variant="outline" className="mb-6">
            Early development · Phase 1
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Every great book,
            <br />
            <span className="text-primary">in every language.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            ReadBabel is an open library where a community shares books,
            translates them with AI, and proofreads the translations together.
          </p>
          <WaitlistForm id="email-hero" className="mt-10 max-w-md" />
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {languages.map((language) => (
              <Badge
                key={language}
                variant="secondary"
                lang={language === "Tiếng Việt" ? "vi" : undefined}
              >
                <HugeiconsIcon icon={TranslateIcon} data-icon="inline-start" />
                {language}
              </Badge>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-14 border-y bg-muted/40">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-3xl font-semibold tracking-tight">
              How it works
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Machine translation is good enough for a first draft of a whole
              book, but not good enough to trust on its own. ReadBabel combines
              the speed of AI with the care of people.
            </p>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <Card className="h-full">
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <HugeiconsIcon icon={step.icon} className="size-5" />
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                      <CardTitle>{step.title}</CardTitle>
                      <CardDescription>{step.text}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roadmap */}
        <section
          id="roadmap"
          className="mx-auto max-w-5xl scroll-mt-14 px-6 py-20"
        >
          <h2 className="text-3xl font-semibold tracking-tight">Roadmap</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            We are building the foundation now. Join the waitlist to hear when
            each phase opens.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {phases.map((phase, index) => (
              <Card
                key={phase.phase}
                className={index === 0 ? "ring-2 ring-primary/40" : undefined}
              >
                <CardHeader>
                  <Badge variant={index === 0 ? "default" : "outline"}>
                    {phase.phase}
                  </Badge>
                  <CardTitle className="mt-2">{phase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Principles */}
        <section className="border-t bg-muted/40">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title}>
                <HugeiconsIcon
                  icon={principle.icon}
                  className="size-6 text-primary"
                />
                <h3 className="mt-4 font-semibold">{principle.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {principle.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Be among the first readers and translators
          </h2>
          <p className="mt-3 text-muted-foreground">
            Get one email when ReadBabel opens, plus occasional calls for
            contributors: code, translation, proofreading and design.
          </p>
          <WaitlistForm id="email-footer" className="mt-8 max-w-md" />
        </section>
      </main>

      <Separator />
      <footer className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
        <p>
          © 2026 ReadBabel contributors · Code AGPL-3.0 · Translations CC BY-SA
          4.0
        </p>
        <p>Non-profit · No ads · Open source</p>
      </footer>
    </div>
  )
}
